// Icons
import { GrMenu } from "react-icons/gr";
import { IoSearch } from "react-icons/io5";
import { FaRegGem } from "react-icons/fa";
import { IoSettingsOutline } from "react-icons/io5";
import { CiMenuKebab } from "react-icons/ci";


import './Sidebar.css'
import './TitleHovering.css'

const Sidebar = () => {
    return (
        <div className="sidebar">
            <div className="top">

                {/* menu-search-icons */}
                <div className="menu-search-icons">
                    <p className="icons icon-menu icon-styling "><GrMenu /> <span className="icon-menu-text">Collaps Menu</span></p>
                    <p className="icons icon-search icon-styling search-postion"><IoSearch /> <span className="icon-menu-text">Search</span></p>
                </div>

                {/* new chat */}
                <div className=" new-chat ">
                    <p className="icon-styling new-chat-tooltip">
                        <i className="material-symbols-outlined new-chat-icons">edit_square</i>
                        <span className="icon-menu-text">New Chat</span></p>
                    <p className=" new-chat-text" >New chat</p>
                </div>

                {/* Gem */}
                <div>
                    <p className="gem-heading">Gems</p>
                </div>

                {/* Story book */}
                <div className="story-book" >
                    <div className="story-book-left">
                        <p className="icon-styling storybook-tooltip">
                            <span className="material-symbols-outlined menu-book">menu_book</span>
                            <span className="icon-menu-text">Storybook</span>
                        </p>
                        <p className="story-book-text">Storybook</p>
                    </div>
                    <div className="icon-styling">
                        <span className="material-symbols-outlined pin-icon ">keep</span>
                        <span className="three-dots-icon"><CiMenuKebab/></span>
                    </div>
                </div>

                {/* explore gem */}
                <div className="gems-section">
                    <p className="gems-icon icon-styling gems-tooltip">
                        <FaRegGem />
                        <span className="icon-menu-text">Explore Gems</span>
                    </p>
                    <p className="gems-text">Explore Gems</p>
                </div>

                {/* recent */}
                <div className="recent">
                    <p>Recent</p>
                </div>


            </div>
            <div className="bottom">
                <div className="settings">
                    <p className="icon-styling settings-tooltip">
                        <IoSettingsOutline />
                        <span className="icon-menu-text">Settings & Help</span>
                    </p>
                    <p className="settings-text">Settings & help</p>
                </div>
            </div>
        </div>
    )
}
export default Sidebar