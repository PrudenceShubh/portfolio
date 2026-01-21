import React from "react";
import { FaInstagram } from "react-icons/fa";
import { FiGithub, FiYoutube } from "react-icons/fi";
import { CiLinkedin } from "react-icons/ci";
import { BsTwitterX } from "react-icons/bs";
import { MdOutlineMail } from "react-icons/md";
import TooltipButton from "./uicomponents/tooltip";

const icons = [
  { Icon: FaInstagram, label: "Instagram", link: "https://www.instagram.com/shubh.u.u?igsh=Zmx2cng1NWt5Z2Ft" },
  { Icon: FiGithub, label: "GitHub", link: "https://github.com/PrudenceShubh" },
  { Icon: CiLinkedin, label: "LinkedIn", link: "https://www.linkedin.com/in/shubham-kumar-vishwakarma-31865b2a0/" },
  { Icon: BsTwitterX, label: "Twitter / X", link: "https://x.com/Shubhamkum54502" },
  { Icon: MdOutlineMail, label: "Email", link: "mailto:shubham.work.holder@gmail.com" },
  { Icon: FiYoutube, label: "YouTube", link: "https://youtube.com/@shubhamkumarvishwakarma1785?si=NgdWZVJkR6Ct2GKQ" },
];

const ConnectionButtons = () => {
  return (
    <div className="flex gap-4 text-2xl pt-4">
      {icons.map(({ Icon, label, link }, index) => (
        <a key={index} href={link} target="_blank" rel="noreferrer">
          <TooltipButton text={label}>
            <Icon />
          </TooltipButton>
        </a>
      ))}
    </div>
  );
};

export default ConnectionButtons;
