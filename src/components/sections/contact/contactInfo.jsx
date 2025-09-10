import React from 'react'
import { RiMapPinLine, RiPhoneLine, RiMailLine } from '@remixicon/react'
import { FaComputer } from 'react-icons/fa6'


const ContactInfo = () => {
    return (
        <div className="col-lg-4">
            <div className="contact-content-part  wow fadeInUp delay-0-2s">

                <div className="single-contact wow fadeInUp" data-wow-delay=".2s">
                    <div className="contact-icon">
                        <i><RiMapPinLine size={20} /></i>
                    </div>
                    <h2>our office:</h2>
                    <p>Jurain,Dhaka Bangladesh</p>
                </div>


                <div className="single-contact wow fadeInUp" data-wow-delay=".4s">
                    <div className="contact-icon">
                        <i><FaComputer size={20} /></i>
                    </div>
                    <h2>Working Hours:</h2>
                    <p>24/7 All Days</p>
                </div>


                <div className="single-contact wow fadeInUp" data-wow-delay=".6s">
                    <div className="contact-icon">
                        <i><RiMailLine size={20} /></i>
                    </div>
                    <h2>Email us:</h2>
                    <p>websitename@mail.com</p>
                </div>

            </div>
        </div>
    )
}

export default ContactInfo