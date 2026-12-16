export const lanchConfetti = () => {
  const positionList = [
    {
      x: window.innerWidth * 0.5,
      y: window.innerHeight * 0.6,
      x: window.innerWidth * 0.25,
      y: window.innerHeight * 0.4,
      x: window.innerWidth * 0.75,
      y: window.innerHeight * 0.3,
    },
  ];

  for(let i = 0; i < positionList.length; i++){
    const positionOne = positionList[i] * i * 250;
    const positionTwo = positionList[i] * i * 180;

    setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 55,
        angle: 60,
        origin: { x: 0 },
        position: positionOne,
      });
      confetti({
        particleCount: 100,
        spread: 55,
        angle: 120,
        origin: { x: 1 },
        position: positionTwo,
      });
    }, 200);
  }

  confetti({
    particleCount: 150,
    spread: 70,
    origin: { y: 0.5 },
    colors: [
      "#3498db",
      "#eced43",
      "#92d934",
      "#ff2ff3",
      "#e21212",
      "#fafdf3",
      "#54fff1",
    ],
  });
};
