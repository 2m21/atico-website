'use client'
import { motion } from 'motion/react';
import { useState, useEffect } from 'react'

interface props {
    size: number,
    icon: "arrow_right" | "arrow_left" | "arrow_up" | "arrow_down" | "big_arrow_right" | "big_chevron_down" | "diamond" | "black_arrow",
    axis: "y" | "x",
    delay?: number,
}

export default function MovingIcon({size, icon, axis, delay} : props) {
    
    const [move, setMove] = useState<boolean>(false);
    useEffect(() => {
        const change = setInterval(() => setMove(set => !set), 500);
        return () => clearInterval(change);
    }, [move]);

    const axis_variants = {
        y_axis:{
            default:{
                y: 0,
            },
            move:{
                y: 5,
            }
        },
        x_axis:{
            default:{
                x: 0,
            },
            move:{
                x: 5,
            }
        },
    };

    const choose_icon = (icon_variant : string) => {
        if(icon_variant === "arrow_right") return "/arrow-right.svg";
        if(icon_variant === "arrow_left") return "/arrow-left.svg";
        if(icon_variant === "arrow_up") return "/arrow-up.svg";
        if(icon_variant === "arrow_down") return "/arrow-down.svg";
        if(icon_variant === "big_arrow_right") return "/big-arrow-white.svg";
        if(icon_variant === "big_chevron_down") return "/big-chevron-white.svg";
        if(icon_variant === "diamond") return "/diamond.png";
        if(icon_variant === "black_arrow") return "/arrow-down-black.svg";
    };

    return(
        <motion.div
        variants={axis === 'y' ? axis_variants.y_axis : axis_variants.x_axis}
        animate={move ? "default" : "move"}
        transition={{duration: 0, delay: delay}}
        >
            <img className={`h-${size}`} src={choose_icon(icon)}/>
        </motion.div>
    )
}