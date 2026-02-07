const newsData = {
  "news": [
    { "id": 1, "title": "Breaking News", "content": "Something important happened.", "date": "2026-02-01", "comments": [{ "id": 1, "author": "Jane", "text": "Interesting!", "date": "2026-02-07" }] },
    { "id": 2, "title": "Tech Industry Update", "content": "A major tech company announced a new product.", "date": "2026-02-05", "comments": [{ "id": 1, "author": "Leo", "text": "Looks promising.", "date": "2026-02-05" }] },
    { "id": 3, "title": "Global Market News", "content": "Markets reacted strongly to new data.", "date": "2026-02-03", "comments": [{ "id": 1, "author": "Mia", "text": "Volatility explained.", "date": "2026-02-03" }] },
    { "id": 4, "title": "Sports Championship Results", "content": "Underdogs secured a victory.", "date": "2026-01-30", "comments": [{ "id": 1, "author": "Ryan", "text": "Amazing match!", "date": "2026-01-30" }] },
    { "id": 5, "title": "Health Breakthrough", "content": "Researchers revealed a new treatment.", "date": "2026-01-28", "comments": [{ "id": 1, "author": "Olivia", "text": "This could save lives.", "date": "2026-01-28" }] },

    { "id": 6, "title": "AI Regulation Update", "content": "Governments announced AI regulations.", "date": "2026-01-26", "comments": [{ "id": 1, "author": "Victor", "text": "Expected move.", "date": "2026-01-26" }] },
    { "id": 7, "title": "Climate Change Report", "content": "Scientists warn of rising temperatures.", "date": "2026-01-25", "comments": [{ "id": 1, "author": "Isla", "text": "Very concerning.", "date": "2026-01-25" }] },
    { "id": 8, "title": "Education Reform Plan", "content": "New policies aim to modernize schools.", "date": "2026-01-24", "comments": [{ "id": 1, "author": "Grace", "text": "Much needed.", "date": "2026-01-24" }] },
    { "id": 9, "title": "Space Mission Success", "content": "A probe sent back new images.", "date": "2026-01-23", "comments": [{ "id": 1, "author": "Luna", "text": "Incredible!", "date": "2026-01-23" }] },
    { "id": 10, "title": "Economic Forecast", "content": "Moderate growth expected this year.", "date": "2026-01-22", "comments": [{ "id": 1, "author": "Oliver", "text": "Let’s hope so.", "date": "2026-01-22" }] },

    { "id": 11, "title": "Public Transport Expansion", "content": "New metro lines announced.", "date": "2026-01-21", "comments": [{ "id": 1, "author": "Mason", "text": "Great news.", "date": "2026-01-21" }] },
    { "id": 12, "title": "Cybersecurity Alert", "content": "Experts warn of new threats.", "date": "2026-01-20", "comments": [{ "id": 1, "author": "Ethan", "text": "Stay safe.", "date": "2026-01-20" }] },
    { "id": 13, "title": "Healthcare Funding Boost", "content": "Government increases healthcare budget.", "date": "2026-01-19", "comments": [{ "id": 1, "author": "Ava", "text": "About time.", "date": "2026-01-19" }] },
    { "id": 14, "title": "Energy Sector Update", "content": "Renewables hit new milestone.", "date": "2026-01-18", "comments": [{ "id": 1, "author": "Noah", "text": "Positive step.", "date": "2026-01-18" }] },
    { "id": 15, "title": "Startup Investment Boom", "content": "Funding rises across startups.", "date": "2026-01-17", "comments": [{ "id": 1, "author": "Sophia", "text": "Great momentum.", "date": "2026-01-17" }] },

    { "id": 16, "title": "Housing Market Trends", "content": "Prices show signs of stabilizing.", "date": "2026-01-16", "comments": [{ "id": 1, "author": "James", "text": "Good news.", "date": "2026-01-16" }] },
    { "id": 17, "title": "International Summit", "content": "World leaders discuss cooperation.", "date": "2026-01-15", "comments": [{ "id": 1, "author": "Daniel", "text": "Important talks.", "date": "2026-01-15" }] },
    { "id": 18, "title": "Tourism Recovery", "content": "Tourism numbers rise again.", "date": "2026-01-14", "comments": [{ "id": 1, "author": "Chloe", "text": "Great to see.", "date": "2026-01-14" }] },
    { "id": 19, "title": "Retail Sales Increase", "content": "Spending increases during holidays.", "date": "2026-01-13", "comments": [{ "id": 1, "author": "Lucas", "text": "Strong demand.", "date": "2026-01-13" }] },
    { "id": 20, "title": "Weather Alert Issued", "content": "Storm warnings across regions.", "date": "2026-01-12", "comments": [{ "id": 1, "author": "Ella", "text": "Stay safe.", "date": "2026-01-12" }] },

    { "id": 21, "title": "New Smartphone Launch", "content": "Flagship phone unveiled.", "date": "2026-01-11", "comments": [{ "id": 1, "author": "Kevin", "text": "Looks sleek.", "date": "2026-01-11" }] },
    { "id": 22, "title": "Banking Sector Update", "content": "Interest rates remain steady.", "date": "2026-01-10", "comments": [{ "id": 1, "author": "Harper", "text": "Expected.", "date": "2026-01-10" }] },
    { "id": 23, "title": "Agriculture Report", "content": "Crop yields improve.", "date": "2026-01-09", "comments": [{ "id": 1, "author": "Henry", "text": "Good sign.", "date": "2026-01-09" }] },
    { "id": 24, "title": "Entertainment Awards", "content": "Winners announced last night.", "date": "2026-01-08", "comments": [{ "id": 1, "author": "Zoe", "text": "Well deserved.", "date": "2026-01-08" }] },
    { "id": 25, "title": "Gaming Industry News", "content": "New console sales surge.", "date": "2026-01-07", "comments": [{ "id": 1, "author": "Alex", "text": "Exciting times.", "date": "2026-01-07" }] },

    { "id": 26, "title": "Logistics Update", "content": "Supply chains improve globally.", "date": "2026-01-06", "comments": [{ "id": 1, "author": "Sam", "text": "Finally.", "date": "2026-01-06" }] },
    { "id": 27, "title": "Fashion Industry Trends", "content": "Sustainable fashion gains traction.", "date": "2026-01-05", "comments": [{ "id": 1, "author": "Nina", "text": "Love this trend.", "date": "2026-01-05" }] },
    { "id": 28, "title": "Automotive Update", "content": "EV adoption increases.", "date": "2026-01-04", "comments": [{ "id": 1, "author": "Chris", "text": "Future is electric.", "date": "2026-01-04" }] },
    { "id": 29, "title": "Urban Development Plan", "content": "City announces redevelopment project.", "date": "2026-01-03", "comments": [{ "id": 1, "author": "Emma", "text": "Looks promising.", "date": "2026-01-03" }] },
    { "id": 30, "title": "Startup Acquisition", "content": "Major company acquires startup.", "date": "2026-01-02", "comments": [{ "id": 1, "author": "Liam", "text": "Smart move.", "date": "2026-01-02" }] },

    { "id": 31, "title": "New Year Celebrations", "content": "Cities celebrate the new year.", "date": "2026-01-01", "comments": [{ "id": 1, "author": "Bella", "text": "Beautiful events.", "date": "2026-01-01" }] },
    { "id": 32, "title": "Year in Review", "content": "Highlights from last year.", "date": "2025-12-31", "comments": [{ "id": 1, "author": "Aaron", "text": "What a year.", "date": "2025-12-31" }] },
    { "id": 33, "title": "Holiday Travel Surge", "content": "Airports report high traffic.", "date": "2025-12-29", "comments": [{ "id": 1, "author": "Rachel", "text": "So crowded.", "date": "2025-12-29" }] },
    { "id": 34, "title": "Retail Holiday Sales", "content": "Stores report record sales.", "date": "2025-12-27", "comments": [{ "id": 1, "author": "Tom", "text": "Big discounts.", "date": "2025-12-27" }] },
    { "id": 35, "title": "Winter Weather Alert", "content": "Heavy snowfall expected.", "date": "2025-12-25", "comments": [{ "id": 1, "author": "Ivy", "text": "Stay warm.", "date": "2025-12-25" }] },

    { "id": 36, "title": "Energy Prices Drop", "content": "Fuel prices decrease slightly.", "date": "2025-12-23", "comments": [{ "id": 1, "author": "Oscar", "text": "Good news.", "date": "2025-12-23" }] },
    { "id": 37, "title": "Healthcare Hiring Surge", "content": "Hospitals recruit more staff.", "date": "2025-12-21", "comments": [{ "id": 1, "author": "Paula", "text": "Much needed.", "date": "2025-12-21" }] },
    { "id": 38, "title": "Education Enrollment Rise", "content": "Universities see more students.", "date": "2025-12-19", "comments": [{ "id": 1, "author": "Brian", "text": "Positive trend.", "date": "2025-12-19" }] },
    { "id": 39, "title": "Sports Transfer News", "content": "Star player changes teams.", "date": "2025-12-17", "comments": [{ "id": 1, "author": "Kyle", "text": "Unexpected.", "date": "2025-12-17" }] },
    { "id": 40, "title": "Music Festival Announced", "content": "Lineup revealed for summer.", "date": "2025-12-15", "comments": [{ "id": 1, "author": "Sophie", "text": "Can’t wait!", "date": "2025-12-15" }] },

    { "id": 41, "title": "Streaming Platform Update", "content": "New features launched.", "date": "2025-12-13", "comments": [{ "id": 1, "author": "Max", "text": "Nice upgrade.", "date": "2025-12-13" }] },
    { "id": 42, "title": "Public Health Advisory", "content": "Officials issue health guidance.", "date": "2025-12-11", "comments": [{ "id": 1, "author": "Nora", "text": "Important info.", "date": "2025-12-11" }] },
    { "id": 43, "title": "Construction Project Completed", "content": "New bridge opens to traffic.", "date": "2025-12-09", "comments": [{ "id": 1, "author": "Frank", "text": "Looks solid.", "date": "2025-12-09" }] },
    { "id": 44, "title": "Food Industry Innovation", "content": "Plant-based foods gain popularity.", "date": "2025-12-07", "comments": [{ "id": 1, "author": "Tina", "text": "Great alternatives.", "date": "2025-12-07" }] },
    { "id": 45, "title": "Maritime Trade Update", "content": "Shipping volumes increase.", "date": "2025-12-05", "comments": [{ "id": 1, "author": "George", "text": "Trade recovering.", "date": "2025-12-05" }] },

    { "id": 46, "title": "Financial Literacy Campaign", "content": "New education programs launched.", "date": "2025-12-03", "comments": [{ "id": 1, "author": "Linda", "text": "Very useful.", "date": "2025-12-03" }] },
    { "id": 47, "title": "Airport Expansion Plan", "content": "New terminal approved.", "date": "2025-12-01", "comments": [{ "id": 1, "author": "Peter", "text": "Needed upgrade.", "date": "2025-12-01" }] },
    { "id": 48, "title": "Wildlife Conservation Effort", "content": "New protections announced.", "date": "2025-11-29", "comments": [{ "id": 1, "author": "Iris", "text": "Great initiative.", "date": "2025-11-29" }] },
    { "id": 49, "title": "Ocean Cleanup Project", "content": "Cleanup efforts expand globally.", "date": "2025-11-27", "comments": [{ "id": 1, "author": "Sean", "text": "Much needed.", "date": "2025-11-27" }] },
    { "id": 50, "title": "Digital Payments Growth", "content": "Cashless payments increase.", "date": "2025-11-25", "comments": [{ "id": 1, "author": "Rita", "text": "Convenient.", "date": "2025-11-25" }] },

    { "id": 51, "title": "New Library Opens", "content": "Community library opens downtown.", "date": "2025-11-23", "comments": [{ "id": 1, "author": "Paul", "text": "Love this.", "date": "2025-11-23" }] },
    { "id": 52, "title": "Mental Health Awareness", "content": "Campaign promotes mental wellbeing.", "date": "2025-11-21", "comments": [{ "id": 1, "author": "Clara", "text": "Very important.", "date": "2025-11-21" }] },
    { "id": 53, "title": "E-commerce Growth", "content": "Online sales reach new highs.", "date": "2025-11-19", "comments": [{ "id": 1, "author": "Ben", "text": "Not surprising.", "date": "2025-11-19" }] },
    { "id": 54, "title": "Renewable Energy Investment", "content": "Investments hit record levels.", "date": "2025-11-17", "comments": [{ "id": 1, "author": "Daisy", "text": "Future-focused.", "date": "2025-11-17" }] },
   {
  "id": 55,
  "title": "Smart City Initiative",
  "content": "City adopts smart technology.",
  "date": "2026-02-06",
  "comments": [
    { "id": 1, "author": "Victor", "text": "Exciting development.", "date": "2025-11-15" },
    { "id": 2, "author": "Alice", "text": "Really interesting!", "date": "2025-11-16" },
    { "id": 3, "author": "Liam", "text": "I didn’t expect this.", "date": "2025-11-17" },
    { "id": 4, "author": "Sophia", "text": "Great news for everyone.", "date": "2025-11-18" },
    { "id": 5, "author": "Noah", "text": "I’m excited to see what happens next.", "date": "2025-11-19" },
    { "id": 6, "author": "Olivia", "text": "Totally agree with this.", "date": "2025-11-20" },
    { "id": 7, "author": "Ethan", "text": "Thanks for sharing!", "date": "2025-11-21" },
    { "id": 8, "author": "Emma", "text": "This is impressive.", "date": "2025-11-22" },
    { "id": 9, "author": "Mason", "text": "Can’t wait for the results.", "date": "2025-11-23" },
    { "id": 10, "author": "Ava", "text": "Very informative.", "date": "2025-11-24" }
  ]
}
  ]
}



const today = new Date();
const yesterday = new Date(today);
yesterday.setDate(today.getDate() - 1);
const yyyy = yesterday.getFullYear();
const mm = String(yesterday.getMonth() + 1).padStart(2, '0'); 
const dd = String(yesterday.getDate()).padStart(2, '0');
const yesterdayStr = `${yyyy}-${mm}-${dd}`;
let mostCommentedNews = null;
let maxComments = 0;

for (const news of newsData.news) {
  if (news.date === yesterdayStr) {
    const commentCount = news.comments.length;
    if (commentCount > maxComments) {
      maxComments = commentCount;
      mostCommentedNews = news;
    }
  }
}

if (mostCommentedNews) {
  console.log("Yesterday's most commented news:");
  console.log(`Title: ${mostCommentedNews.title}`);
  console.log(`Comments: ${mostCommentedNews.comments.length}`);
} else {
  console.log("No news published yesterday.");
}
