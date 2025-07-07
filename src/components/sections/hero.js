import React, { useState, useEffect } from 'react';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import styled from 'styled-components';
import { navDelay, loaderDelay } from '@utils';
import { usePrefersReducedMotion } from '@hooks';

const StyledHeroSection = styled.section`
  ${({ theme }) => theme.mixins.flexCenter};
  flex-direction: column;
  align-items: flex-start;
  min-height: 100vh;
  height: 100vh;
  padding: 0;

  @media (max-height: 700px) and (min-width: 700px), (max-width: 360px) {
    height: auto;
    padding-top: var(--nav-height);
  }

  h1 {
    margin: 0 0 30px 4px;
    color: var(--green);
    font-family: var(--font-mono);
    font-size: clamp(var(--fz-sm), 5vw, var(--fz-md));
    font-weight: 400;

    @media (max-width: 480px) {
      margin: 0 0 20px 2px;
    }
  }

  h3 {
    margin-top: 5px;
    color: var(--slate);
    line-height: 0.9;
  }

  p {
    margin: 20px 0 0;
    max-width: 540px;
  }

  .email-link {
    ${({ theme }) => theme.mixins.bigButton};
    margin-top: 50px;
  }
`;

const Hero = () => {
  const [isMounted, setIsMounted] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const timeout = setTimeout(() => setIsMounted(true), navDelay);
    return () => clearTimeout(timeout);
  }, []);

  const one = <h1>Hi, my name is</h1>;

  const two = <h2 className="big-heading">Ahamed Irfan</h2>;

  const three = <h3 className="big-heading">I build fast, scalable web apps</h3>;

  const four = (
    <>
      <p>
        I'm a passionate software engineer crafting modern web & mobile apps with a focus on
        performance, real-time features, and great user experience. I specialize in technologies
        like Next.js, React, Node js, MongoDB, and Wear OS. Available for freelance & full-time work
        via{' '}
        <a
          href="https://www.fiverr.com/sellers/ahamedirfanirf/edit"
          target="_blank"
          rel="noreferrer">
          Fiverr
        </a>
        .
      </p>
    </>
  );

  const five = (
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      <a
        className="email-link"
        href="https://www.fiverr.com/sellers/ahamedirfanirf/edit"
        target="_blank"
        rel="noreferrer">
        💼 Message me on Fiverr
      </a>
      <a className="email-link" href="https://wa.me/918838784707" target="_blank" rel="noreferrer">
        📞 Hire me full-time
      </a>
    </div>
  );

  const items = [one, two, three, four, five];

  return (
    <StyledHeroSection>
      {prefersReducedMotion ? (
        <>
          {items.map((item, i) => (
            <div key={i}>{item}</div>
          ))}
        </>
      ) : (
        <TransitionGroup component={null}>
          {isMounted &&
            items.map((item, i) => (
              <CSSTransition key={i} classNames="fadeup" timeout={loaderDelay}>
                <div style={{ transitionDelay: `${i + 1}00ms` }}>{item}</div>
              </CSSTransition>
            ))}
        </TransitionGroup>
      )}
    </StyledHeroSection>
  );
};

export default Hero;
