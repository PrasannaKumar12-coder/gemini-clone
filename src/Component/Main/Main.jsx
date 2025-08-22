import { useState, useEffect, useRef } from 'react';
import './Main.css'
import { IoMdArrowDropdown } from "react-icons/io";
import { FaPlus } from "react-icons/fa6";
import { TbAdjustmentsHorizontal } from "react-icons/tb";
import { MdKeyboardVoice } from "react-icons/md";
import { IoMdGlobe } from "react-icons/io";
import { BsCardImage } from "react-icons/bs";
import { RxCardStackPlus } from "react-icons/rx";
import { LuBookOpenCheck } from "react-icons/lu";

const Main = () => {
    const [containers, setContainers] = useState(false);
    const [toolsOpen, setToolsOpen] = useState(false);
    const containerRef = useRef(null);
    const toolsRef = useRef(null);

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            // Close model dropdown
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                setContainers(false);
            }

            // Close tools dropdown
            if (toolsRef.current && !toolsRef.current.contains(event.target)) {
                setToolsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div className='main-section'>
            <div className='top-nav'>
                {/* 1 */}
                <div>
                    <div>
                        <h3 className='gemini-name'>Gemini</h3>
                    </div>
                    <div ref={containerRef} className="model-selector-container">
                        <div className={`flash-info ${containers ? 'containers-open' : ''}`} onClick={() => setContainers(!containers)}>
                            <p className='flash-name'>2.5 Flash </p>
                            <p className='arrow-icon'><IoMdArrowDropdown /></p>
                        </div>

                        {/* Model dropdown */}
                        {containers && (
                            <div className='on-click'>
                                <p className='on-click-name'>Choose your model</p>
                                <div className='upgrade-section'>
                                    <div className='div1'>
                                        <p className='update-name'>Upgrade to Google AI Pro</p>
                                        <p className='update-name2'>Get our most capable models & features</p>
                                    </div>
                                    <div className='div2'>
                                        <a
                                            href="https://one.google.com/explore-plan/gemini-advanced?utm_source=gemini&utm_medium=web&utm_campaign=mode_switcher&g1_landing_page=65"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            <button type="button" className='update-button'>Update</button>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* 2 */}
                <div>
                    <div className='right-container'>
                        <p className='right-upgrade'><a target='_blank' href="https://one.google.com/explore-plan/gemini-advanced?utm_source=gemini&utm_medium=web&utm_campaign=sidenav_evo&g1_landing_page=65">Upgrade</a></p>
                        <p className='profile'>P</p>
                    </div>
                </div>
            </div>

            <div className="main-container">
                <div className='user-name'>
                    <h1>Hello, Prasanna Kumar</h1>
                </div>
                <div className='input-main-box'>
                    <input type='text' placeholder='Ask Gemini' />
                    <div className='input-sub-container'>
                        <div className='left-info' ref={toolsRef}>
                            <p className='plus-icon'> <FaPlus /></p>
                            <div
                                className="more-tools"
                                onClick={() => setToolsOpen(!toolsOpen)}
                            >
                                <p className='adjecst-tool'><TbAdjustmentsHorizontal /></p>
                                <p className='adjecst-tool-text'>Tools</p>
                            </div>

                            {/* Tools dropdown */}
                            {toolsOpen && (
                                <div className='tools-container'>
                                    <div className='tool-container-item'>
                                        <p><IoMdGlobe /></p>
                                        <p> Deep Research</p>
                                    </div>
                                    <div className='tool-container-item'>
                                        <p><RxCardStackPlus /></p>
                                        <p> Canva</p>
                                    </div>
                                    <div className='tool-container-item'>
                                        <p><BsCardImage /></p>
                                        <p> Images with Imagen</p>
                                    </div>
                                    <div className='tool-container-item'>
                                        <p><LuBookOpenCheck /></p>
                                        <p> Guided Learning</p>
                                    </div>

                                </div>
                            )}
                        </div>
                        <div>
                            <p className='mike'><MdKeyboardVoice /></p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Main