import linkedin from "../assets/linkedin2.svg";
import linkedinBlack from "../assets/linkedin.svg";
import github from "../assets/github-dark.svg";
import githubBlack from "../assets/github-light.svg"
import google from "../assets/gmail2.svg";
import googleBlack from "../assets/gmail.svg"


export const icons = [
  {
    icon_dark: linkedin,
    icon_light: linkedinBlack,
    iconLink: "https://www.linkedin.com/in/asem-as321/",
  },
  {
    icon_dark: github,
    icon_light: githubBlack,
    iconLink: "https://github.com/Asem-Mohamed-321?tab=repositories",
    color: "white",
  },
  {
    icon_dark: google,
    icon_light: googleBlack,
    iconLink: "mailto:asem.student.321@gmail.com",
    color: "white",
    explicitRounded: true, // I add this for the icons that doesnt have rounded corners to make them rounded
  },
];
