import bcrypt from 'bcrypt';

const password = "hello123";

async function passwordDemo() {
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log("Original password:", password);
    console.log("Hashed password:", hashedPassword);

    const isMatch = await bcrypt.compare(
        password, hashedPassword
    );


    console.log("Password match:", isMatch);
    const isMatchWrong = await bcrypt.compare(
        "llaaabbbhhhh", hashedPassword
    );
    console.log("iswrongmatched password:", isMatchWrong);
}

passwordDemo();