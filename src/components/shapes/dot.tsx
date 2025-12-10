import React, { CSSProperties } from 'react'
import { borderRadiusVar, colorVar } from '../../lib/helpers'
import { HEIGHT, WIDTH } from '../../lib/consts'
import { AbsoluteFill } from 'remotion'

type DotPatternProps = {
    styles?: CSSProperties
}

const DotPattern: React.FC<DotPatternProps> = (props) => {

    return (
        <>
        <div
            style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                alignItems: "center",
                gap: 50,
                marginTop: 20,
                width: WIDTH / 3,
                position: "absolute",
                left: "80%",
                // transform: "translate(-50%, 20%)",
                ...props.styles
            }}
        >
            <DotLine style={{
                opacity: 0.1
            }} />

            <DotLine style={{
                opacity: 0.2
            }} />

            <DotLine style={{
                opacity: 0.3
            }} />

            <DotLine />

            <DotLine />
            
            <DotLine />
            
            <DotLine />

            <DotLine />

            <DotLine style={{
                opacity: 0.3
            }} />

            <DotLine style={{
                opacity: 0.2
            }} />

            <DotLine style={{
                opacity: 0.1
            }} />
        </div>
        </>
    )
}

export default DotPattern

type DotLineProps = {
    style?: CSSProperties
}

const DotLine: React.FC<DotLineProps> = ({
    style
}) => {
    const row = 10
    return (
        <div
            style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                alignItems: "center",
                gap: 50,
                ...style
            }}
        >
            {
                new Array(row).fill(null).map((ar, index) => 
                    <span style={{
                        display: "block",
                        width: '5px',
                        height: '5px',
                        borderRadius: borderRadiusVar('100%'),
                        background: colorVar('white'),
                        opacity: index >= 5 ? (1 - ((index % 5) / 5)) : ((index % 5) / 5),
                    }}></span>
                )
            }
        </div>
    )
}