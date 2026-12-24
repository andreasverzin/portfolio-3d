import { AiFillGithub, AiFillLinkedin } from 'react-icons/ai';
import { FaSquareXTwitter } from 'react-icons/fa6';
import {
  SocialIcons,
  CompanyContainer,
  FooterWrapper,
  LinkColumn,
  LinkItem,
  LinkList,
  LinkTitle,
  Slogan,
  SocialContainer,
  SocialIconsContainer,
} from './FooterStyles';

const Footer = () => {
  return (
    <FooterWrapper>
      <LinkList>
        <LinkColumn>
          <LinkTitle>Telegram</LinkTitle>
          <LinkItem href="https://t.me/a_verzin">@a_verzin</LinkItem>
        </LinkColumn>
        <LinkColumn>
          <LinkTitle>Email</LinkTitle>
          <LinkItem href="mailto:andreas.verzin@gmail.com">andreas.verzin@gmail.com</LinkItem>
        </LinkColumn>
      </LinkList>
      <SocialIconsContainer>
        <CompanyContainer>
          <Slogan>Andrey Verzin {new Date().getFullYear()}</Slogan>
        </CompanyContainer>
        <SocialContainer>
          <SocialIcons href="https://github.com/andreasverzin" aria-label="GitHub">
            <AiFillGithub size="2rem" />
          </SocialIcons>
          <SocialIcons href="https://www.linkedin.com/in/avfrontender" aria-label="LinkedIn">
            <AiFillLinkedin size="2rem" />
          </SocialIcons>
          <SocialIcons href="https://x.com/brazilforester" aria-label="X">
            <FaSquareXTwitter size="2rem" />
          </SocialIcons>
        </SocialContainer>
      </SocialIconsContainer>
    </FooterWrapper>
  );
};

export default Footer;
