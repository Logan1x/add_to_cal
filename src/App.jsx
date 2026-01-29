import { useState } from 'react'

/**
 * Formats a Date object to UTC in YYYYMMDDTHHMMSSZ format
 * @param {Date} date - The date to format
 * @returns {string} Formatted date string
 */
function formatDateToUTC(date) {
  const year = date.getUTCFullYear()
  const month = String(date.getUTCMonth() + 1).padStart(2, '0')
  const day = String(date.getUTCDate()).padStart(2, '0')
  const hours = String(date.getUTCHours()).padStart(2, '0')
  const minutes = String(date.getUTCMinutes()).padStart(2, '0')
  const seconds = String(date.getUTCSeconds()).padStart(2, '0')
  
  return `${year}${month}${day}T${hours}${minutes}${seconds}Z`
}

function App() {
  const handleAddToCalendar = () => {
    // Hardcoded event fields
    const title = "Demo Event"
    const details = "Created from my Vite React app"
    const location = "Online"
    const startISO = "2026-01-30T10:00:00+05:30"
    const endISO = "2026-01-30T11:00:00+05:30"
    
    // Convert ISO strings to Date objects
    const startDate = new Date(startISO)
    const endDate = new Date(endISO)
    
    // Format dates to UTC
    const startUTC = formatDateToUTC(startDate)
    const endUTC = formatDateToUTC(endDate)
    
    // Build Google Calendar URL using URLSearchParams
    const baseURL = "https://calendar.google.com/calendar/render"
    const url = new URL(baseURL)
    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: title,
      details: details,
      location: location,
      dates: `${startUTC}/${endUTC}`
    })
    
    url.search = params.toString()
    
    // Open in new tab
    window.open(url.toString(), "_blank", "noopener,noreferrer")
  }

  return (
    <div>
      <button onClick={handleAddToCalendar}>Add to Calendar</button>
    </div>
  )
}

export default App
