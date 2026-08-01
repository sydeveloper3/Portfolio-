import React, { useState } from 'react';
import { Container, Wrapper, Title, Desc, CardContainer, ToggleButtonGroup, ToggleButton, Divider } from './ProjectsStyle';
import ProjectCard from '../Cards/ProjectCards';
import { projects } from '../../data/constants';

const Projects = ({ openModal, setOpenModal }) => {
  const [toggle, setToggle] = useState('all');

  return (
    <Container id="projects">
      <Wrapper>
        <Title>Featured Projects</Title>
        <Desc>
          A selection of full-stack web applications, real-time messaging platforms, microservices, and high-performance frontend interfaces.
        </Desc>
        <ToggleButtonGroup>
          <ToggleButton active={toggle === 'all'} value="all" onClick={() => setToggle('all')}>
            ALL PROJECTS
          </ToggleButton>
          <Divider />
          <ToggleButton active={toggle === 'fullstack'} value="fullstack" onClick={() => setToggle('fullstack')}>
            FULL STACK & APIS
          </ToggleButton>
          <Divider />
          <ToggleButton active={toggle === 'frontend'} value="frontend" onClick={() => setToggle('frontend')}>
            FRONTEND & UI
          </ToggleButton>
        </ToggleButtonGroup>
        <CardContainer>
          {toggle === 'all'
            ? projects.map((project) => (
                <ProjectCard key={project.id} project={project} openModal={openModal} setOpenModal={setOpenModal} />
              ))
            : projects
                .filter((item) => item.category === toggle)
                .map((project) => (
                  <ProjectCard key={project.id} project={project} openModal={openModal} setOpenModal={setOpenModal} />
                ))}
        </CardContainer>
      </Wrapper>
    </Container>
  );
};

export default Projects;