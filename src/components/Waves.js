import React from 'react';
import styled from 'styled-components';

const MainContainer = styled.main`
  height: 100vh;
  width: 100vw;
  position: relative;
  background: linear-gradient(to right, #b92b27, #1565c0);
  overflow: hidden;
  z-index: -100;
`;

const Header = styled.div`
  height: 100%;
  width: 100%;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  img {
    margin: 0;
    border: 0;
  }

  h1 {
    font-weight: 300;
    font-size: 3rem;
    color: white;
    margin: 0;
  }
`;

const WavesSVG = styled.svg`
  position: absolute;
  top: 65%;
  left: 0;
  width: 100%;
  height: 40vh;
`;

const WavePaths = styled.g`
  use {
    animation: move-waves 10s ease-in-out infinite;
    fill: url(#wave-gradient);
  }
  use:nth-child(odd) {
    animation-direction: reverse;
    animation-duration: 13s;
  }
  use:nth-child(1) {
    animation-delay: -2s;
    opacity: 0.7;
  }
  use:nth-child(2) {
    animation-delay: -3s;
    opacity: 0.5;
  }
  use:nth-child(3) {
    animation-delay: -4s;
    opacity: 0.3;
  }
  use:nth-child(4) {
    animation-delay: -5s;
  }
`;

const WaveComponent = () => {
  return (
    <MainContainer>
      <Header>
        <img src="" alt="" />
        <h1>waves</h1>
      </Header>

      <div>
        <WavesSVG
          xmlns="http://www.w3.org/2000/svg"
          xmlnsXlink="http://www.w3.org/1999/xlink"
          viewBox="0 24 150 28"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="wave-gradient" gradientTransform="rotate(90)">
              <stop offset="5%" stopColor="#4286f4" />
              <stop offset="35%" stopColor="#373b44" />
            </linearGradient>
            <path
              id="a"
              d="M-160 44c30 0 58-18 88-18s58 18 88 18 58-18 88-18 58 18 88 18v44h-352z"
            />
          </defs>
          <WavePaths>
            <use xlinkHref="#a" x="0" />
            <use xlinkHref="#a" x="50" y="3" />
            <use xlinkHref="#a" x="100" y="5" />
            <use xlinkHref="#a" x="150" y="7" />
          </WavePaths>
        </WavesSVG>
      </div>
    </MainContainer>
  );
};

export default WaveComponent;
