const newYear = {
  title: "Happy and prosperous New Year.",
  text: "May it be good to you, your family and your business.",
};

/** The homepage greetings for a date in Nigeria, or null outside the holidays. */
export function seasonFor(date) {
  const [month, day, year] = new Intl.DateTimeFormat("en-US", {
    timeZone: "Africa/Lagos",
    month: "numeric",
    day: "numeric",
    year: "numeric",
  })
    .format(date)
    .split("/")
    .map(Number);

  if (month === 12 && day >= 20 && day <= 25) {
    return {
      art: "tree",
      greetings: [
        { title: "Merry Christmas to all our clients.", text: "Thank you for trusting us this far." },
        newYear,
      ],
    };
  }
  if (month === 12 && day === 26) {
    return {
      art: "gifts",
      greetings: [
        { title: "Happy Boxing Day to all our clients.", text: "Your trust is the best gift we received this year." },
        newYear,
      ],
    };
  }
  if (month === 12 && day > 26) {
    return {
      art: "gifts",
      greetings: [
        { title: `Thank you for a wonderful ${year}.`, text: "To all our clients: we could not have done it without you." },
        newYear,
      ],
    };
  }
  if (month === 1 && day <= 6) {
    return {
      art: "gifts",
      greetings: [
        { title: "Happy New Year to all our clients.", text: "Thank you for trusting us this far." },
        { title: `May ${year} be your best year yet.`, text: "Good health, peace and progress to you and your business." },
      ],
    };
  }
  return null;
}
