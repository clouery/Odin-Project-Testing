export default function capitalize(word) {
    if(!(/^[a-zA-Z]+$/i).test(word)){
        throw new Error('non letter characters in the string!');
    }

    return word.toUpperCase();
}
