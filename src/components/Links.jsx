import { Earth, Github, Instagram, Linkedin, Mail, PhoneCall } from "lucide-react";
import React from "react";
const Links = () => {
 return(
  <div className="Links">
   <ul className="Link">
    <li><Linkedin /></li>
    <li><Earth /></li>
    <li><Github /></li>
    <li><Instagram /></li>
    <li><PhoneCall /></li>
    <li><Mail /></li>
   </ul>
  </div>
 )
};

export default Links;