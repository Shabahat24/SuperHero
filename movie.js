function superHero(movie){

    if (movie ==="Iron Man"){
        return "Tony Stark"
    }

    if (movie === "Batman") {
        return "Bruce Wayne";
    }

    if (movie === "Spider-Man") {
        return "Peter Parker";
    }

    if (movie === "Superman") {
        return "Clark Kent";
    }

    return "Hero Not Found";

}

export default superHero;