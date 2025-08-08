import { DropdownIcon } from "@/components"
import { Link } from "react-router"

const CustomNavlink = (props: { className?: string, title: string, to: string }) => {
    const classes = `font-bold hover:text-gray-500 duration-150 ${props.className}`
    return <Link className={classes} to={props.to}>{props.title} <DropdownIcon /></Link>

}

export default CustomNavlink