import { useState , useEffect , useCallback } from "react";

import { getFormattedDate } from "../utils/dateHelper";

function Header(){

    const [date , setDate] = useState(getFormattedDate())

    const updateDate = useCallback(() => {
        setDate(getFormattedDate())
    } , [])

    useEffect(() => {
        const now = new Date()

        const midnight = new Date(
            now.getFullYear(),
            now.getMonth(),
            now.getDate() + 1,
            0 , 0 , 0
        )

        const msUnitlMidnight = midnight - now

        const timeout = setTimeout(() => {
            updateDate()

            const interval = setInterval(updateDate , 86400000)

            return () => clearInterval(interval)
        },msUnitlMidnight)

        return () => clearTimeout(timeout)
    } , [updateDate])


    return (
        <div className="header">

            <div style={{position : 'relative'}}>
                <span className="header-title-glow">ARISE</span>
                <h1 className="header-title">ARISE</h1>
            </div>

             <p className="header-tagline">◈ SOLO LEVELING SYSTEM ◈</p>

             {/* This paragraph shows the live date string.
          {date} is JSX syntax for inserting a JavaScript variable
          directly into the HTML — React will display its current value */}
      <p className="header-date">{date}</p>
        </div>
    )

}

export default Header;