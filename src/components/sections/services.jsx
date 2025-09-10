import React from "react";
import { RiGlobalFill, RiQuillPenLine, RiPantoneFill } from "@remixicon/react";
import Title from "../ui/title";
import ZoomIn from "../animations/zoomIn";
import { IoSettings } from "react-icons/io5";
import { FaMobileScreenButton } from "react-icons/fa6";

const servicesList = [
  {
    id: 1,
    icon: <IoSettings size={65} />,
    service_name: "Frontend Engineering",
    service_description:
      "I build fast, responsive, and user-friendly interfaces using modern technologies.",
  },
  {
    id: 2,
    icon: <RiQuillPenLine size={65} />,
    service_name: "Website Design",
    service_description:
      "Crafting intuitive and engaging app interfaces tailored for seamless user interaction.",
  },
  {
    id: 3,
    icon: <FaMobileScreenButton size={65} />,
    service_name: "Application Design",
    service_description:
      "Designing visually appealing and responsive websites that captivate and convert visitors.",
  },
];
const Services = () => {
  return (
    <section id="services" className="services-area">
      <div className="container">
        <div className="row">
          <div className="col-xl-12 col-lg-12">
            <Title>
              <p>Services</p>
              <h2>Quality Services</h2>
            </Title>
          </div>
        </div>
        <div className="row">
          {servicesList.map(
            ({ icon, id, service_description, service_name }) => {
              return (
                <div key={id} className="col-lg-4 col-md-6">
                  <ZoomIn id={id}>
                    <div className="service-item">
                      {icon}
                      <h4>{service_name}</h4>
                      <p>{service_description}</p>
                    </div>
                  </ZoomIn>
                </div>
              );
            }
          )}
        </div>
      </div>
    </section>
  );
};

export default Services;
