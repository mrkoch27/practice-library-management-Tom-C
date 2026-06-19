//CLASS WORK// Code ends at line 62

class libraryItem {
    constructor(title, id, isAvailable = true) {
        this.title = title;
        this.id = id;
        this.isAvailable = isAvailable;
    }

    checkOut() {
        if (this.isAvailable) {
            return `${this.title} is in stock.`;
        } else {
            return `${this.title} is not in stock.`;
        }
    }

    returnItem() {
        this.isAvailable = true;
        return `${this.title} is back in stock.`;
    }
}

class book extends libraryItem {
    constructor(title, id, isAvailable, author, genre) {
        super(title, id, isAvailable);
        this.author = author;
        this.genre = genre;
    }
}

class dvd extends libraryItem {
    constructor(title, id, isAvailable, director, duration) {
        super(title, id, isAvailable);
        this.director = director;
        this.duration = duration;
    }
}

class magazine extends libraryItem {
    constructor(title, id, isAvailable, issueNumber, publisher) {
        super(title, id, isAvailable);
        this.issueNumber = issueNumber;
        this.publisher = publisher;
    }
}

let newBook = new book("Dante's Inferno", "1234", true, "Dante Alleghiri", "History");
let newDvd = new dvd("The Shining", "9876", false, "Stanley Kubrick", "150 mins");
let newMagazine = new magazine("New Yorker", "5678", true, "50", "Conde Neste");

console.log(newDvd.checkOut());
console.log(newDvd.returnItem());
console.log(newDvd.checkOut());

console.log(newBook.checkOut());
console.log(newBook.returnItem());
console.log(newBook.checkOut());

console.log(newMagazine.checkOut());
console.log(newMagazine.returnItem());
console.log(newMagazine.checkOut());



//Original, done before class, disregard

class Library_Item {
    constructor(){
        this.title = title;
        this.id = id;
        this.is_available = is_available;
    }
    item_status(checkOut){
    if (is_available === "no") {
        console.log("This item is currently availabe for check out.");
    } else { //don't have to write "new code", just the console log as it will trigger if checkOut is equal to 0
        console.log("This item is currently checked out.");
    }        
    item_action(returnItem)
        if (Library_Item > 0){
            console.log("Thank you for returning this item.");
    }
}
}

class Books extends Library_Item{
    constructor(title, id, is_available){
        super();
        this.author = author;
        this.genre = genre;
    }
}

class DVDs extends Library_Item{
    constructor(title, id, is_available, genre){
        super();
        this.director = director;
        this.duration = duration;
    }
}

class Magazines extends Library_Item{
    constructor(title, id, is_available, genre){
        super();
        this.issue_number = issue_number;
        this.publisher = publisher;
    }
}

let the_Savage_Detectives = new Books(
    title = "The Savage Detectives",
    id = "863.64",
    is_available = "yes",
    author = "Roberto Bolano",
    genre = "Post Modern Fiction",
)

let the_Sweet_Hereafter = new Books(
    title = "The Sweet Hereafter",
    id = "813.54",
    is_available = "no",
    author = "Russell Banks",
    genre = "Literary Fiction",
)

let walk_Hard = new DVDs(
    title = "Walk Hard: The Dewey Cox Story",
    id = "791.437",
    is_available = "yes",
    genre = "Comedy",
    director = "Jake Kasdan",
    duration = "96 minutes",
)

let new_Yorker = new Magazines(
    title = "The New Yorker",
    id = "720.12",
    is_available = "yes",
    genre = "Politics/Culture",
    issue_number = "43",
    publisher = "Conde Nast",
)

console.log(the_Savage_Detectives);
console.log(the_Sweet_Hereafter);
console.log(walk_Hard);
console.log(new_Yorker);