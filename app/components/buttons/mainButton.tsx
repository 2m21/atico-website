'use client'
import { motion } from 'motion/react';
import { useState } from 'react'

interface props {
    link?: string,
    text?: string,
    color: "yellow" | "slate",
    left_img?: string,
    right_img?: string,
    type?: "fit" | "fill",
    link_mode?: "same_page",
}

export default function MainButton({link, text, color, left_img, right_img, type, link_mode}: props) {
    
    interface color_selector_props {
        id: string,
        color: string,
    };
    const [isMouseIn, setIsMouseIn] = useState<boolean>(false);
    const thickness = 3;
    const top_layer_variants = {
        default:{
            paddingInline: thickness * 2,
            height: thickness,
        },
        hovering:{
            paddingInline: thickness * 2, // * 4,
            height: thickness, // * 2,
        }
    };
    const mid_layer_variants = {
        default:{
            paddingInline: thickness,
            height: thickness,
        },
        hovering:{
            paddingInline: thickness, // * 2,
            height: thickness, // * 2,
        }
    };
    const point_variants = {
        default:{
            width: thickness,
            height: thickness,
        },
        hovering:{
            width: thickness, // * 2,
            height: thickness, // * 2,
        }
    };
    const center_variants = {
        default:{
            width: thickness,
        },
        hovering:{
            width: thickness, // * 2,
        }
    };
    const handleMouseEnter = () => {
        setIsMouseIn(true);
    };
    const handleMouseLeave = () => {
        setIsMouseIn(false);
    };
    const color_selector = ({id, color}: color_selector_props) => {
        if(!isMouseIn) {
            if(color === 'yellow') {
                if          (id === "top-line") {                   return "bg-[var(--yellow-400)]"
                } else if   (id === "top-mid-corner-left") {        return "bg-[var(--yellow-400)]"
                } else if   (id === "top-mid-line") {               return "bg-[var(--yellow-100)]"
                } else if   (id === "top-mid-corner-right") {       return "bg-[var(--yellow-700)]"
                } else if   (id === "center-far-left") {            return "bg-[var(--yellow-400)]"
                } else if   (id === "center-left") {                return "bg-[var(--yellow-100)]"
                } else if   (id === "center") {                     return "bg-[var(--yellow-700)]"
                } else if   (id === "center-right") {               return "bg-[var(--yellow-500)]"
                } else if   (id === "center-far-right") {           return "bg-[var(--yellow-800)]"
                } else if   (id === "bottom-mid-corner-left") {     return "bg-[var(--yellow-700)]"
                } else if   (id === "bottom-mid-line") {            return "bg-[var(--yellow-500)]"
                } else if   (id === "bottom-mid-corner-right") {    return "bg-[var(--yellow-800)]"
                } else if   (id === "bottom-line") {                return "bg-[var(--yellow-800)]"
                } else 
                    return "bg-[var(--yellow-200)]"
            } else if(color === 'slate')  {
                if          (id === "top-line") {                   return "bg-[var(--slate-400)]"
                } else if   (id === "top-mid-corner-left") {        return "bg-[var(--slate-400)]"
                } else if   (id === "top-mid-line") {               return "bg-[var(--slate-100)]"
                } else if   (id === "top-mid-corner-right") {       return "bg-[var(--slate-700)]"
                } else if   (id === "center-far-left") {            return "bg-[var(--slate-400)]"
                } else if   (id === "center-left") {                return "bg-[var(--slate-100)]"
                } else if   (id === "center") {                     return "bg-[var(--slate-700)]"
                } else if   (id === "center-right") {               return "bg-[var(--slate-500)]"
                } else if   (id === "center-far-right") {           return "bg-[var(--slate-800)]"
                } else if   (id === "bottom-mid-corner-left") {     return "bg-[var(--slate-700)]"
                } else if   (id === "bottom-mid-line") {            return "bg-[var(--slate-500)]"
                } else if   (id === "bottom-mid-corner-right") {    return "bg-[var(--slate-800)]"
                } else if   (id === "bottom-line") {                return "bg-[var(--slate-800)]"
                } else 
                    return "bg-[var(--slate-200)]"
            }
        } else if (isMouseIn) {
            if(color === 'yellow') {
                if          (id === "top-line") {                   return "bg-white" //"bg-[var(--yellow-400)]" 
                } else if   (id === "top-mid-corner-left") {        return "bg-white" //"bg-[var(--yellow-400)]" 
                } else if   (id === "top-mid-line") {               return "bg-[var(--yellow-100)]" //"bg-[var(--yellow-100)]"
                } else if   (id === "top-mid-corner-right") {       return "bg-white" //"bg-[var(--yellow-700)]"
                } else if   (id === "center-far-left") {            return "bg-white" //"bg-[var(--yellow-400)]"
                } else if   (id === "center-left") {                return "bg-[var(--yellow-100)]" //"bg-[var(--yellow-100)]"
                } else if   (id === "center") {                     return "bg-white" //"bg-[var(--yellow-700)]"
                } else if   (id === "center-right") {               return "bg-[var(--yellow-500)]" //"bg-[var(--yellow-500)]"
                } else if   (id === "center-far-right") {           return "bg-white" //"bg-[var(--yellow-800)]"
                } else if   (id === "bottom-mid-corner-left") {     return "bg-white" //"bg-[var(--yellow-700)]" 
                } else if   (id === "bottom-mid-line") {            return "bg-[var(--yellow-500)]" //"bg-[var(--yellow-500)]" 
                } else if   (id === "bottom-mid-corner-right") {    return "bg-white" //"bg-[var(--yellow-800)]"
                } else if   (id === "bottom-line") {                return "bg-white" //"bg-[var(--yellow-800)]" 
                } else 
                    return "bg-[var(--yellow-200)]"
            } else if(color === 'slate') {
                if          (id === "top-line") {                   return "bg-white" //"bg-[var(--yellow-400)]" 
                } else if   (id === "top-mid-corner-left") {        return "bg-white" //"bg-[var(--yellow-400)]" 
                } else if   (id === "top-mid-line") {               return "bg-[var(--slate-100)]" //"bg-[var(--yellow-100)]"
                } else if   (id === "top-mid-corner-right") {       return "bg-white" //"bg-[var(--yellow-700)]"
                } else if   (id === "center-far-left") {            return "bg-white" //"bg-[var(--yellow-400)]"
                } else if   (id === "center-left") {                return "bg-[var(--slate-100)]" //"bg-[var(--yellow-100)]"
                } else if   (id === "center") {                     return "bg-white" //"bg-[var(--yellow-700)]"
                } else if   (id === "center-right") {               return "bg-[var(--slate-500)]" //"bg-[var(--yellow-500)]"
                } else if   (id === "center-far-right") {           return "bg-white" //"bg-[var(--yellow-800)]"
                } else if   (id === "bottom-mid-corner-left") {     return "bg-white" //"bg-[var(--yellow-700)]" 
                } else if   (id === "bottom-mid-line") {            return "bg-[var(--slate-500)]" //"bg-[var(--yellow-500)]" 
                } else if   (id === "bottom-mid-corner-right") {    return "bg-white" //"bg-[var(--yellow-800)]"
                } else if   (id === "bottom-line") {                return "bg-white" //"bg-[var(--yellow-800)]" 
                } else 
                    return "bg-[var(--slate-200)]"
            }
        }
    };

    return(
        <a href={link} target={link_mode === "same_page" ? "_self" : "_blank"}>
    <motion.div
    onMouseEnter={handleMouseEnter}
    onMouseLeave={handleMouseLeave}
    whileHover={{y: -2}}
    id="main-button-container"
    className={`flex items-center justify-center ${type === 'fill' ? "w-full" : "w-fit"}`}>
        <motion.div
        whileTap={{scale: 0.95}}
        transition={{duration: 0.16, ease: [.15,.18,.13,1]}}
        id="main-button-content"
        className={`flex flex-col h-fit ${type === 'fill' ? "w-full" : "w-fit"}`}>
            <motion.div
            variants={top_layer_variants}
            animate={isMouseIn ? "hovering" : "default"}
            transition={{duration: 0.16, ease: [.15,.18,.13,1]}}
            className="flex w-full">
                <div className={`w-full ${color_selector({id: "top-line", color: color})}`}></div>
            </motion.div>
            <motion.div
                variants={mid_layer_variants}
                animate={isMouseIn ? "hovering" : "default"}
                transition={{duration: 0.16, ease: [.15,.18,.13,1]}}
                className='flex w-full'>
                    {Array(3).fill(null).map((_, i : number) => (
                        <motion.div
                            key={i}
                            variants={point_variants}
                            animate={isMouseIn ? "hovering" : "default"}
                            transition={{duration: 0.16, ease: [.15,.18,.13,1]}}
                            className={`${i === 1 ? "flex-1" : null} ${i === 0 ? color_selector({id: "top-mid-corner-left", color: color}) : null } ${i === 1 ? color_selector({id: "top-mid-line", color: color}) : null } ${i === 2 ? color_selector({id: "top-mid-corner-right", color: color}) : null }`}></motion.div>
                    ))}
            </motion.div>
            <div
            className={`flex ${type === 'fill' ? "w-full" : "w-fit"}`}>
                {Array(2).fill(null).map((_, i : number) => (
                    <motion.div
                    key={i}
                    variants={center_variants}
                    animate={isMouseIn ? "hovering" : "default"}
                    transition={{duration: 0.16, ease: [.15,.18,.13,1]}}
                    className={`${i === 0 ? color_selector({id: "center-far-left", color: color}) : null } ${i === 1 ? color_selector({id: "center-left", color: color}) : null }`}>
                    </motion.div>
                ))}
                <div
                id="main-button-center"
                className={`main-button-text ${type === 'fill' ? "w-full" : "w-fit"} ${color_selector({id: "", color: color})}`}>
                    {left_img && <img src={left_img} className='h-5' alt="left_image_button"/>}
                    {text && <p>{text}</p>}
                    {right_img && <img src={right_img} className='h-5' alt="right_image_button"/>}
                </div>
                {Array(2).fill(null).map((_, i : number) => (
                    <motion.div
                    key={i}
                    variants={center_variants}
                    animate={isMouseIn ? "hovering" : "default"}
                    transition={{duration: 0.16, ease: [.15,.18,.13,1]}}
                    className={`${i === 0 ? color_selector({id: "center-right", color: color}) : null } ${i === 1 ? color_selector({id: "center-far-right", color: color}) : null }`}></motion.div>
                ))}
            </div>
            <motion.div
            variants={mid_layer_variants}
            animate={isMouseIn ? "hovering" : "default"}
            transition={{duration: 0.16, ease: [.15,.18,.13,1]}}
            className="flex w-full">
                {Array(3).fill(null).map((_, i : number) => (
                    <motion.div
                    key={i}
                    variants={point_variants}
                    animate={isMouseIn ? "hovering" : "default"}
                    transition={{duration: 0.16, ease: [.15,.18,.13,1]}}
                    className={`${i === 1 ? "flex-1" : null} ${i === 0 ? color_selector({id: "bottom-mid-corner-left", color: color}) : null } ${i === 1 ? color_selector({id: "bottom-mid-line", color: color}) : null } ${i === 2 ? color_selector({id: "bottom-mid-corner-right", color: color}) : null }`}>
                    </motion.div>
                ))}
            </motion.div>
            <motion.div
            variants={top_layer_variants}
            animate={isMouseIn ? "hovering" : "default"}
            transition={{duration: 0.16, ease: [.15,.18,.13,1]}}
            className="flex w-full">
                <div className={`w-full ${color_selector({id: "bottom-line", color: color})}`}></div>
            </motion.div>
        </motion.div>
    </motion.div>
        </a>
    )
}