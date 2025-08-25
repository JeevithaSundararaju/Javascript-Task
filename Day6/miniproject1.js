
let movies = ["Leo", "Vikram", "RRR", "Pushpa", "KGF"];

function bookMovie(movieName) {
   
    if (movies.includes(movieName)) {
        console.log(`Ticket booked for "${movieName}"`);
    } else {
        console.log(`Movie "${movieName}" not available`);
    }
}

bookMovie("Leo");      
bookMovie("Bahubali"); 
