type PowiadomienieEmail = {
    typ: 'email',
    temat: string,
    tresc: string,
    odbiorca: string,
}

type PowiadomienieSMS = {
    typ: 'sms',
    tresc: string,
    numerTelefonu: number,
}

type PowiadomieniePush = {
    typ: 'push',
    tytul: string,
    tresc: string,
    url: string,
}

type Powiadomienie = PowiadomienieEmail | PowiadomienieSMS | PowiadomieniePush;

function walidacja(element: string | number, operacja: string):boolean {
    if(operacja === 'email') {
        if(typeof element === 'string') {
            if(element.includes('@')) {
                return true;
            }
            else {
                console.log(`[${element}]${operacja} nieprawidlowy adres email`);
                return false;
            }
        }
        else {
            console.log("Błąd typu")
            return false;
        }
    }
    else if(operacja === 'telefon') {
        if(typeof element === 'number') {
            if(element.toString().length == 9) {
                return true;
            }
            else {
                console.log(`[${element}]${operacja} numer telefonu jest niepoprawny`);
                return false;
            }
        }
        else {
            console.log("Błędny typ")
            return false;
        }
    }
    else if(operacja === 'url') {
        if(typeof element === 'string') {
            if(element.includes('https://')) {
                return true;
            }
            else {
                console.log(`[${element}]${operacja} url nie jest prawidlowy`);
                return false;
            }
        }
        else {
            console.log("Błędny typ")
            return false;
        }
    }
    else {
        console.log("bład")
        return false;
    }
}

function wyslij(powiadomienie: Powiadomienie):void {
    if(powiadomienie.typ == 'email') {
        if(walidacja(powiadomienie.odbiorca, 'email')) {
            console.log(`************${powiadomienie.temat}************`)
            console.log(powiadomienie.tresc)
            console.log(`Do: ${powiadomienie.odbiorca}`)
            console.log(`********************************`)
        }
        else {
            throw Error;
        }
    }
    else if(powiadomienie.typ == 'sms') {
        if(walidacja(powiadomienie.numerTelefonu, 'telefon')) {
            console.log(`************${powiadomienie.numerTelefonu}************`)
            console.log(powiadomienie.tresc)
            console.log(`********************************`)
        }
        else {
            throw Error;
        }
    }
    else if(powiadomienie.typ == 'push') {
        if(walidacja(powiadomienie.url, 'url')) {
            console.log(`************${powiadomienie.url}************`)
            console.log(powiadomienie.tresc)
            console.log(`********************************`)
        }
        else {
            throw Error;
        }
    }
    else {
        throw Error;
    }
}

wyslij({
    typ: 'email',
    temat: "HUJHUJHUJ",
    tresc: "dfhhsdjlkfhjksahfjskahfjsahd",
    odbiorca: "hUJHUJUJUJ@fdsaf.sfda",
})
wyslij({
    typ: "sms",
    tresc: "jksdhdfjklhsjkfhjkshfjkhsfj",
    numerTelefonu: 123456789,
})
wyslij({
    typ:'push',
    tytul:"bomba",
    tresc: "sdflajkhgskjahgjklsafgjsfhajkl;ghsjkl;hgjklsafhgjl",
    url: "https://op.gg"
})