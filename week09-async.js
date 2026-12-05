
async function fetchData(links){
    console.log('Fetching your Data... Loading State')
    try{
    const usernames = await fetch(links);

    if (!usernames.ok) {
      throw new Error(`Error! Wall hit!!!: ${usernames.status}`);
    }

    const users = await usernames.json();
    return users;
}catch(error){
    console.error(`${error} internet Drop 404 Fetch Failed`)
} finally{
    console.log(`Fetching data stopped... Rest state`)
}




} 
async function formatResult() {
    const data = await fetchData('https://jsonplaceholder.typicode.com/users/5');
    if (!data) return "No data found";
    const infoNeeded = [data.name,data.username,data.email,data.id];
    let formatedText = `${infoNeeded[0]}'s gmail is ${infoNeeded[2]}, and his username is ${infoNeeded[1]} his id: Number is ${infoNeeded[3]}.`;
    console.log (formatedText)
}

formatResult();