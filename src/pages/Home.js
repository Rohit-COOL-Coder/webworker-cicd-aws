import React, { useRef, useState } from "react";

function* buttonGuideGenerator() {
  yield {
    id: 1,
    title: "Profile",
    description: "This button takes the user to their profile page.",
  };

  yield {
    id: 2,
    title: "Settings",
    description:
      "This button opens the settings page where users can update preferences.",
  };

  yield {
    id: 3,
    title: "Notifications",
    description: "This button shows all recent notifications.",
  };

  yield {
    id: 4,
    title: "Messages",
    description: "This button opens the messages or chat section.",
  };

  yield {
    id: 5,
    title: "Logout",
    description: "This button logs the user out of the application safely.",
  };
}

function Home() {
  const guideRef = useRef(buttonGuideGenerator());

  const [currentStep, setCurrentStep] = useState(guideRef.current.next());

  const buttons = [
    { id: 1, label: "Profile" },
    { id: 2, label: "Settings" },
    { id: 3, label: "Notifications" },
    { id: 4, label: "Messages" },
    { id: 5, label: "Logout" },
  ];

  const handleNext = () => {
    const nextStep = guideRef.current.next();
    setCurrentStep(nextStep);
  };

  const restartGuide = () => {
    guideRef.current = buttonGuideGenerator();
    setCurrentStep(guideRef.current.next());
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Home Page</h2>

      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        {buttons.map((button) => {
          const isActive =
            !currentStep.done && currentStep.value.id === button.id;

          return (
            <button
              key={button.id}
              style={{
                padding: "10px 16px",
                border: isActive ? "2px solid blue" : "1px solid gray",
                backgroundColor: isActive ? "#dbeafe" : "#f3f4f6",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              {button.label}
            </button>
          );
        })}
      </div>

      {!currentStep.done ? (
        <div
          style={{
            padding: "16px",
            border: "1px solid #ddd",
            borderRadius: "8px",
            backgroundColor: "#f9fafb",
            marginBottom: "16px",
          }}
        >
          <h3>{currentStep.value.title}</h3>
          <p>{currentStep.value.description}</p>
          <button
            onClick={handleNext}
            style={{
              padding: "8px 14px",
              borderRadius: "6px",
              border: "none",
              backgroundColor: "blue",
              color: "white",
              cursor: "pointer",
            }}
          >
            Next
          </button>
        </div>
      ) : (
        <div
          style={{
            padding: "16px",
            border: "1px solid #ddd",
            borderRadius: "8px",
            backgroundColor: "#ecfdf5",
          }}
        >
          <h3>Guide Completed 🎉</h3>
          <p>You have seen all the button explanations.</p>
          <button
            onClick={restartGuide}
            style={{
              padding: "8px 14px",
              borderRadius: "6px",
              border: "none",
              backgroundColor: "green",
              color: "white",
              cursor: "pointer",
            }}
          >
            Restart Guide
          </button>
        </div>
      )}
    </div>
  );
}

export default Home;
