"use client";

import { useEffect, useRef, useState } from "react";

type Coordinates = {
    x: number;
    y: number;
};



const circleCount = 3;
const trailColors = ["#dcdcdc", "#f5f5f5", "#ffffff"];

function MouseTrail(){
    const [coordinates, setCoordinates] = useState<Coordinates[]>(() =>
        Array.from({ length: circleCount }, () => ({ x: 0, y: 0 }))
    );
    const targetCoordinates = useRef<Coordinates>({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (event: MouseEvent) => {
            const nextCoordinates: Coordinates = {
                x: event.clientX,
                y: event.clientY,
            };

            targetCoordinates.current = nextCoordinates;
            // console.log(`x: ${nextCoordinates.x}, y: ${nextCoordinates.y}`);
        };

        let animationFrameId: number;

        const animate = () => {
            setCoordinates((currentCoordinates) =>
                currentCoordinates.map((current, index) => {
                    const destination = index === 0
                        ? targetCoordinates.current
                        : currentCoordinates[index - 1];
                    const speed = index === 0 ? 0.35 : 0.16;

                    return {
                        x: current.x + (destination.x - current.x) * speed,
                        y: current.y + (destination.y - current.y) * speed,
                    };
                })
            );

            animationFrameId = requestAnimationFrame(animate);
        };

        window.addEventListener("mousemove", handleMouseMove);
        animationFrameId = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return(
        <>
            {coordinates.map((coordinate, index) => (
                <div
                    key={index}
                    className="fixed z-50 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ left: coordinate.x, top: coordinate.y, height: Math.max(2, 24 - index * 4), width: Math.max(2, 24 - index * 4), backgroundColor: trailColors[index % trailColors.length] }}
                />
            ))}
        </>
    );
}

export default MouseTrail;