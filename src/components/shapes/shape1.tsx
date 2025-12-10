import React, { useRef } from 'react'
import { colorVar } from '../../lib/helpers'
import { Color } from '../../types'

type Shape1Prop = {
    color: Color
}

const Shape1: React.FC<Shape1Prop> = ({
    color
}) => {
    const svgRef = useRef(null);
    return (
        <svg ref={svgRef} xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" version="1.1" id="Layer_1" x="0px" y="0px" viewBox="0 0 422.5 308.3" xmlSpace="preserve">
            <style type="text/css" dangerouslySetInnerHTML={{ __html: `\n\t.st0{fill:${colorVar('white')};}\n\t.st1{fill:${colorVar(color)};}\n` }} />
            <path className="st0" d="M361.2,9.8c0,0,0.1,0,0.1,0c-89.5,0-179,0-268.5,0c-22.4,0-44.7,0-67.1,0C16,9.9,5,6.6,1.5,15.2  c-3.4,8.5,0,25.9,0,35.2c0,45,0,90,0,135c0,6.1,0,72.9,0,72.9c38.6-5.5,74.4-26.6,99.6-56.4c19.2-22.7,32.3-49.9,49.5-74.2  C198.6,60,278.6,17.9,361.2,9.8z" />
            <path className="st1" d="M422.2,0c-72.7,8.6-143,37.2-201,82c-24,18.5-46,39.8-62.9,64.9c-20.8,30.9-33.5,66.9-56.1,96.6  c-24.9,32.6-61.5,56-101.5,64.9c0.4-18.9,0.9-37.8,1.3-56.8c36.3-5,68.7-26.4,93.7-53.1c30.1-32.2,45.5-75.2,75.9-106.3  c29.4-30.2,66.8-51.8,106.3-66C324.2,9.5,373.4,2.7,422.5,0C422.4,0,422.3,0,422.2,0z" />
        </svg>
    )
}

export default Shape1