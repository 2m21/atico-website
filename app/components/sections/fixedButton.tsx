'use client'
import { motion } from 'motion/react';
import { useState, useEffect } from 'react'
import Badge from '../badges/badge';

interface props {
    link: string,
    title: string,
    subtitle: string,
}

export default function FixedButton({link, title, subtitle} : props) {
    const [isClicked, setIsClicked] = useState<boolean>(false);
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
    const color_selector = (id : string) => {
        if(!isMouseIn) {
            if          (id === "top-line") {                   return "bg-[var(--slate-300)]"
            } else if   (id === "top-mid-corner-left") {        return "bg-[var(--slate-300)]"
            } else if   (id === "top-mid-line") {               return "bg-[var(--slate-50)]"
            } else if   (id === "top-mid-corner-right") {       return "bg-[var(--slate-600)]"
            } else if   (id === "center-far-left") {            return "bg-[var(--slate-300)]"
            } else if   (id === "center-left") {                return "bg-[var(--slate-50)]"
            } else if   (id === "center") {                     return "bg-[var(--slate-200)]"
            } else if   (id === "center-right") {               return "bg-[var(--slate-300)]"
            } else if   (id === "center-far-right") {           return "bg-[var(--slate-600)]"
            } else if   (id === "bottom-mid-corner-left") {     return "bg-[var(--slate-600)]"
            } else if   (id === "bottom-mid-line") {            return "bg-[var(--slate-300)]"
            } else if   (id === "bottom-mid-corner-right") {    return "bg-[var(--slate-600)]"
            } else if   (id === "bottom-line") {                return "bg-[var(--slate-600)]"
            } else 
            return "bg-[var(--slate-200)]"
        } else if (isMouseIn) {
            if          (id === "top-line") {                   return "bg-white" //"bg-[var(--yellow-400)]" 
            } else if   (id === "top-mid-corner-left") {        return "bg-white" //"bg-[var(--yellow-400)]" 
            } else if   (id === "top-mid-line") {               return "bg-[var(--slate-50)]" //"bg-[var(--yellow-100)]"
            } else if   (id === "top-mid-corner-right") {       return "bg-white" //"bg-[var(--yellow-700)]"
            } else if   (id === "center-far-left") {            return "bg-white" //"bg-[var(--yellow-400)]"
            } else if   (id === "center-left") {                return "bg-[var(--slate-50)]" //"bg-[var(--yellow-100)]"
            } else if   (id === "center") {                     return "bg-white" //"bg-[var(--yellow-700)]"
            } else if   (id === "center-right") {               return "bg-[var(--slate-300)]" //"bg-[var(--yellow-500)]"
            } else if   (id === "center-far-right") {           return "bg-white" //"bg-[var(--yellow-800)]"
            } else if   (id === "bottom-mid-corner-left") {     return "bg-white" //"bg-[var(--yellow-700)]" 
            } else if   (id === "bottom-mid-line") {            return "bg-[var(--slate-300)]" //"bg-[var(--yellow-500)]" 
            } else if   (id === "bottom-mid-corner-right") {    return "bg-white" //"bg-[var(--yellow-800)]"
            } else if   (id === "bottom-line") {                return "bg-white" //"bg-[var(--yellow-800)]" 
            } else 
            return "bg-[var(--slate-200)]"
        }
    };
    const [move, setMove] = useState<boolean>(false);
    useEffect(() => {
        const change = setInterval(() => setMove(set => !set), 500);
        return () => clearInterval(change);
    }, [move]);

    const handleMouseEnter = () => {
        setIsMouseIn(true);
    };
    const handleMouseLeave = () => {
        setIsMouseIn(false);
    };
    
    return(
        <div className="z-999 fixed bottom-0 left-0 w-fit h-[14vh] items-start justify-start p-4">
            {!isClicked && 
                <motion.div
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                whileHover={{y: -2}}
                id="main-button-container"
                className="hidden md:flex items-center justify-center w-fit">
                    <motion.div
                    whileTap={{scale: 0.95}}
                    transition={{duration: 0.16, ease: [.15,.18,.13,1]}}
                    id="main-button-content"
                    className="flex flex-col h-fit w-fit">
                        <motion.div
                        variants={top_layer_variants}
                        animate={isMouseIn ? "hovering" : "default"}
                        transition={{duration: 0.16, ease: [.15,.18,.13,1]}}
                        className="flex w-full">
                            <div className={`w-full ${color_selector("top-line")}`}></div>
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
                                className={`${i === 1 ? "flex-1" : null} ${i === 0 ? color_selector("top-mid-corner-left") : null } ${i === 1 ? color_selector("top-mid-line") : null } ${i === 2 ? color_selector("top-mid-corner-right") : null }`}></motion.div>
                            ))}
                        </motion.div>
                        <div className="flex w-fit items-stretch">
                            {Array(2).fill(null).map((_, i : number) => (
                                <motion.div
                                key={i}
                                variants={center_variants}
                                animate={isMouseIn ? "hovering" : "default"}
                                transition={{duration: 0.16, ease: [.15,.18,.13,1]}}
                                className={`${i === 0 ? color_selector("center-far-left") : null } ${i === 1 ? color_selector("center-left") : null }`}>
                                </motion.div>
                            ))}
                            <a href={link} target="_blank">
                            <div
                            id="main-button-center"
                            className={`flex px-4 py-1.5 gap-4 items-center justify-center ${color_selector("")}`}
                            onClick={() => setIsClicked(true)}
                            >
                                <motion.div
                                variants={{
                                    default:{
                                        y: 0,
                                    },
                                    move:{
                                        y: -3,
                                    }
                                }}
                                animate={move ? "default" : "move"}
                                transition={{duration: 0}}
                                >
                                    <Badge color="yellow" text="NEW!" img="/diamond.png"/> 
                                </motion.div>
                                <div className='flex flex-col gap-0 items-start justify-center'>
                                    <p className='text-[var(--slate-600)]'>{title}</p>
                                    <p className='normal-text'>{subtitle}</p>
                                </div>
                            </div>
                            </a>
                            <div className="pr-4 items-center justify-center flex bg-[var(--slate-200)]">
                                <div onClick={() => setIsClicked(true)}>
                                    <img className='h-5' src="/xmark.svg"/>
                                </div>
                            </div>
                            {Array(2).fill(null).map((_, i : number) => (
                                <motion.div
                                key={i}
                                variants={center_variants}
                                animate={isMouseIn ? "hovering" : "default"}
                                transition={{duration: 0.16, ease: [.15,.18,.13,1]}}
                                className={`${i === 0 ? color_selector("center-right") : null } ${i === 1 ? color_selector("center-far-right") : null }`}></motion.div>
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
                                className={`${i === 1 ? "flex-1" : null} ${i === 0 ? color_selector("bottom-mid-corner-left") : null } ${i === 1 ? color_selector("bottom-mid-line") : null } ${i === 2 ? color_selector("bottom-mid-corner-right") : null }`}>
                                </motion.div>
                            ))}
                        </motion.div>
                        <motion.div
                        variants={top_layer_variants}
                        animate={isMouseIn ? "hovering" : "default"}
                        transition={{duration: 0.16, ease: [.15,.18,.13,1]}}
                        className="flex w-full">
                            <div className={`w-full ${color_selector("bottom-line")}`}></div>
                        </motion.div>
                    </motion.div>
                </motion.div>}
        </div>
    )
}