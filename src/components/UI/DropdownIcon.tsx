

const DropdownIcon = (props: { className?: string }) => {
    const classes = `inline-block pb-1 rotate-90 scale-x-75 text-lg ${props.className ?? ""}`

    return <span className={classes}>{">"}</span>
}
export default DropdownIcon;