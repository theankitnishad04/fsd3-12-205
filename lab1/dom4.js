import {EventEmitter} from "events";

const form = new EventEmitter();
form.on("submit",(uname,passward) => {
    console.log(`📩form submitted✅`);
    console.log(`👤user name: ${uname}`);
    console.log(`🔑user password: ${passward}`);

});

form.emit ("submit","ankit@nishad.com","5426423897");