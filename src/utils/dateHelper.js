export function getFormattedDate(){

    const now = new Date()

    const days = ['SUNDAY' , 'MONDAY' , 'TUESDAY' , 'WEDNESDAY' , 'THURSDAY' , 'FRIDAY' , 'SATURDAY']

    const months = ['JANUARY','FEBRUARY','MARCH','APRIL','MAY','JUNE',
                  'JULY','AUGUST','SEPTEMBER','OCTOBER','NOVEMBER','DECEMBER']

    const dayName = days[now.getDay()]

    const dayNum = String(now.getDate()).padStart(2,'0')

      const monthName = months[now.getMonth()]

    const year = now.getFullYear()

    return `${dayName} // ${dayNum} ${monthName} ${year}`
}