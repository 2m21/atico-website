'use client'
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react'

export default function ContactButton(props:any) {
    
    interface color_selector_props {
        id: string,
        color: string,
    };
    const [isMouseIn, setIsMouseIn] = useState<boolean>(false);
    const [isClicked, setIsClicked] = useState<boolean>(false);
    const thickness = 3;
    const top_layer_variants = {
        default:{
            paddingInline: thickness * 2,
            height: thickness,
        },
        hovering:{
            paddingInline: thickness * 2,
            height: thickness,
        }
    };
    const mid_layer_variants = {
        default:{
            paddingInline: thickness,
            height: thickness,
        },
        hovering:{
            paddingInline: thickness,
            height: thickness,
        }
    };
    const point_variants = {
        default:{
            width: thickness,
            height: thickness,
        },
        hovering:{
            width: thickness,
            height: thickness,
        }
    };
    const center_variants = {
        default:{
            width: thickness,
        },
        hovering:{
            width: thickness,
        }
    };
    const handleMouseEnter = () => {
        setIsMouseIn(true);
    };
    const handleMouseLeave = () => {
        setIsMouseIn(false);
    };
    const handleClick = () => {
        setIsClicked(true);
        navigator.clipboard.writeText("hello@atico.games");
    };
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsClicked(false);
        }, 1500)
        return () => {
            clearTimeout(timer);
        }
    }, [isClicked]);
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
    <div className='relative'>
    <div
    id="main-button-container"
    className="flex flex-col items-end justify-center w-45">
        <motion.div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        whileTap={{scale: 0.95}}
        transition={{duration: 0.16, ease: [.15,.18,.13,1]}}
        id="main-button-content"
        className="flex flex-col h-fit w-fit z-2">
            <motion.div
                variants={top_layer_variants}
                animate={isMouseIn ? "hovering" : "default"}
                transition={{duration: 0.16, ease: [.15,.18,.13,1]}}
                className="flex w-full">
                    <div className={`w-full ${color_selector({id: "top-line", color: props.color})}`}></div>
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
                            className={`${i === 1 ? "flex-1" : null} ${i === 0 ? color_selector({id: "top-mid-corner-left", color: props.color}) : null } ${i === 1 ? color_selector({id: "top-mid-line", color: props.color}) : null } ${i === 2 ? color_selector({id: "top-mid-corner-right", color: props.color}) : null }`}></motion.div>
                    ))}
            </motion.div>
            <div className="flex">
                {Array(2).fill(null).map((_, i : number) => (
                    <motion.div
                    key={i}
                    variants={center_variants}
                    animate={isMouseIn ? "hovering" : "default"}
                    transition={{duration: 0.16, ease: [.15,.18,.13,1]}}
                    className={`${i === 0 ? color_selector({id: "center-far-left", color: props.color}) : null } ${i === 1 ? color_selector({id: "center-left", color: props.color}) : null }`}></motion.div>
                ))}
                <motion.div
                variants={{
                    default:{
                        width:"42px",
                    },
                    hovering:{
                        width:"auto",
                    }
                }}
                animate={isMouseIn ? "hovering" : "default"}
                transition={{duration: 0.18, ease: [.15,.18,.13,1]}}
                id="main-button-center"
                className={`flex gap-3 items-center justify-start p-2.5 select-none uppercase overflow-hidden ${color_selector({id: "", color: props.color})}`}>
                    {props.img && <img src={props.img} className='h-5' alt="contact_image"/>}
                        <motion.p
                        initial={{x: 10}}
                        exit={{x: 10}}
                        animate={{x: 0}}
                        key="contact-email"
                        className='flex px-3 py-1 text-xs text-[var(--slate-900)] bg-[var(--slate-400)] rounded-sm'>
                            {props.text}
                        </motion.p>
                </motion.div>
                {Array(2).fill(null).map((_, i : number) => (
                    <motion.div
                    key={i}
                    variants={center_variants}
                    animate={isMouseIn ? "hovering" : "default"}
                    transition={{duration: 0.16, ease: [.15,.18,.13,1]}}
                    className={`${i === 0 ? color_selector({id: "center-right", color: props.color}) : null } ${i === 1 ? color_selector({id: "center-far-right", color: props.color}) : null }`}></motion.div>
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
                        className={`${i === 1 ? "flex-1" : null} ${i === 0 ? color_selector({id: "bottom-mid-corner-left", color: props.color}) : null } ${i === 1 ? color_selector({id: "bottom-mid-line", color: props.color}) : null } ${i === 2 ? color_selector({id: "bottom-mid-corner-right", color: props.color}) : null }`}></motion.div>
                ))}
            </motion.div>
            <motion.div
            variants={top_layer_variants}
            animate={isMouseIn ? "hovering" : "default"}
            transition={{duration: 0.16, ease: [.15,.18,.13,1]}}
            className="flex w-full">
                <div className={`w-full ${color_selector({id: "bottom-line", color: props.color})}`}></div>
            </motion.div>
        </motion.div>
    </div>
    <AnimatePresence>
        {isMouseIn && (
            <motion.div
            initial={{scale: 0, opacity: 0, transition: {duration: 0.2, ease: [.15,.18,.13,1], delay: 1} }}
            exit={{scale: 0, opacity: 0, transition: {duration: 0.2, ease: [.15,.18,.13,1]}}}
            animate={{scale: 1, opacity: 1}}
            key="contact-copy-message"
            className='absolute w-20 select-none z-1 top-16 left-12 flex items-center justify-center px-3 py-1 text-xs bg-[var(--slate-900)] text-[var(--slate-100)] rounded-full'
            >
                <p>{isClicked ? "Copied!" : "Click to copy"}</p>
            </motion.div>
            )}
    </AnimatePresence>
    </div>
    )
}