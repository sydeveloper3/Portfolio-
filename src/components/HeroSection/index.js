import React from "react";
import HeroBgAnimation from "../HeroBgAnimation";
import {
  HeroContainer,
  HeroBg,
  HeroLeftContainer,
  Img,
  HeroRightContainer,
  HeroInnerContainer,
  TextLoop,
  Title,
  Span,
  SubTitle,
  ResumeButton,
} from "./HeroStyle";
import HeroImg from "../../images/HeroImg.png";
import Typewriter from "typewriter-effect";
import { Bio } from "../../data/constants";
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from "react-icons/fa";
import styled, { useTheme } from "styled-components";

const StatsContainer = styled.div`
  display: flex;
  gap: 20px;
  margin-top: 30px;
  flex-wrap: wrap;
  @media (max-width: 960px) {
    justify-content: center;
  }
`;

const StatItem = styled.div`
  background: ${({ theme }) => theme.card_light + '90'};
  border: 1px solid ${({ theme }) => theme.primary + '40'};
  padding: 12px 18px;
  border-radius: 14px;
  backdrop-filter: blur(8px);
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 120px;
  transition: all 0.3s ease;
  &:hover {
    border-color: ${({ theme }) => theme.primary};
    transform: translateY(-3px);
  }
`;

const StatNumber = styled.span`
  font-size: 22px;
  font-weight: 700;
  color: ${({ theme }) => theme.primary};
  font-family: 'Outfit', sans-serif;
`;

const StatLabel = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.text_secondary};
  text-align: center;
  margin-top: 2px;
`;

const SocialIcons = styled.div`
  display: flex;
  gap: 16px;
  margin-top: 24px;
  margin-bottom: 24px;
  @media (max-width: 960px) {
    justify-content: center;
  }
`;

const SocialIcon = styled.a`
  color: ${({ theme }) => theme.text_primary};
  font-size: 24px;
  transition: all 0.3s ease;
  &:hover {
    color: ${({ theme }) => theme.primary};
    transform: translateY(-3px);
  }
`;

const CTAContainer = styled.div`
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  @media (max-width: 960px) {
    justify-content: center;
  }
`;

const SecondaryButton = styled.a`
  text-decoration: none;
  padding: 14px 28px;
  color: ${({ theme }) => theme.text_primary};
  border: 1.5px solid ${({ theme }) => theme.primary};
  border-radius: 20px;
  cursor: pointer;
  font-size: 18px;
  font-weight: 600;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  &:hover {
    background: ${({ theme }) => theme.primary + '20'};
    transform: scale(1.03);
  }
  @media (max-width: 640px) {
    padding: 12px 20px;
    font-size: 16px;
  }
`;

const HeroSection = () => {
  const theme = useTheme();

  return (
    <div id="about">
      <HeroContainer>
        <HeroBg>
          <HeroBgAnimation />
        </HeroBg>
        <HeroInnerContainer>
          <HeroLeftContainer id="Left">
            <Title>
              Hi, I am <br /> {Bio.name}
            </Title>
            <TextLoop>
              I am a
              <Span>
                <Typewriter
                  options={{
                    strings: Bio.roles,
                    autoStart: true,
                    loop: true,
                  }}
                />
              </Span>
            </TextLoop>
            <SubTitle>{Bio.description}</SubTitle>
            
            <CTAContainer>
              <ResumeButton href={Bio.resume} target="_blank">
                View Resume
              </ResumeButton>
              <SecondaryButton href="#projects">
                Explore Projects
              </SecondaryButton>
            </CTAContainer>

            <SocialIcons>
              <SocialIcon href={Bio.github} target="_blank" title="GitHub">
                <FaGithub />
              </SocialIcon>
              <SocialIcon href={Bio.linkedin} target="_blank" title="LinkedIn">
                <FaLinkedin />
              </SocialIcon>
              <SocialIcon href={Bio.twitter} target="_blank" title="Twitter">
                <FaTwitter />
              </SocialIcon>
              <SocialIcon href="#contact" title="Email Contact">
                <FaEnvelope />
              </SocialIcon>
            </SocialIcons>

            <StatsContainer>
              <StatItem>
                <StatNumber>500K+</StatNumber>
                <StatLabel>Daily API Requests Handled</StatLabel>
              </StatItem>
              <StatItem>
                <StatNumber>~40%</StatNumber>
                <StatLabel>MongoDB Query Time Cut</StatLabel>
              </StatItem>
              <StatItem>
                <StatNumber>10+</StatNumber>
                <StatLabel>Production Features Shipped</StatLabel>
              </StatItem>
              <StatItem>
                <StatNumber>7.7</StatNumber>
                <StatLabel>MCA CGPA (Software Eng.)</StatLabel>
              </StatItem>
            </StatsContainer>
          </HeroLeftContainer>

          <HeroRightContainer id="Right">
            <Img src={HeroImg} alt="Saurabh Yadav - Full Stack Engineer" />
          </HeroRightContainer>
        </HeroInnerContainer>
      </HeroContainer>
    </div>
  );
};

export default HeroSection;
