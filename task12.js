const checkSeniorCitizen = (age) => {
    if (age >= 60) {
        return "Senior Citizen";
    } else {
        return "Not a Senior Citizen";
    }
};

console.log(checkSeniorCitizen(65));