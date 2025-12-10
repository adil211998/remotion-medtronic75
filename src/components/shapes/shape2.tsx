import React from 'react'
import { colorVar } from '../../lib/helpers'
import { Color } from '../../types'

type Shape2Prop = {
    color: Color
}

const Shape2: React.FC<Shape2Prop> = ({
    color
}) => {
    return (
        <svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 75.6 71.6" xmlSpace="preserve">
            <style type="text/css" dangerouslySetInnerHTML={{ __html: `\n                .st0{fill:${colorVar("white")};}\n                .st1{fill:${colorVar(color)};}\n            ` }} />
            <g>
                <path className="st0" d="M6.4,71.3C6.4,71.3,6.4,71.3,6.4,71.3c22.9,0,45.8,0,68.7,0c0-23.1,0-46.1,0-69.2c-3.1,3.4-5.4,7.5-6.5,12
		c-0.8,3.3-1.1,6.7-1.6,10c-0.8,5.4-2.1,10.7-4.4,15.7c-1.8,3.9-4.3,7.8-8,10c-3.9,2.3-8.7,2.4-13.2,2.9c-6.8,0.7-13.6,2.4-20,4.9
		C15.2,60,7.7,64,6.4,71.3z" />
                <path className="st1" d="M75.6,0.1c0,0,0-0.1,0-0.1c-2.6-0.1-5.2,1.1-7.1,3s-3.2,4.2-4.1,6.7c-2.4,6-3,12.5-4.2,18.9
		s-3.1,12.9-7.6,17.6c-1.7,1.8-3.7,3.3-6,4.1c-2,0.7-4.1,0.8-6.2,1c-5.4,0.5-10.8,1.4-16.1,2.8C15.3,56.3,2.5,61,0,71.3
		c2.2,0,4.5,0,6.7,0c1.2-5,5.6-8.5,10.1-10.9c8.9-4.8,18.9-6.9,29-8c2.3-0.3,4.7-0.5,6.8-1.4c3.1-1.2,5.5-3.7,7.3-6.4
		c6.1-8.8,7.1-20.1,9.5-30.5c0.7-3.1,1.6-6.3,3.5-8.9C74,3.6,75.6,2,75.6,0.1z" />
            </g>
        </svg>
    )
}

export default Shape2