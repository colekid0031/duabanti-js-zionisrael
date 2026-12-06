## 1 i built an User Data display it goes to the server gets data and formats it for the user to use

# 1: 
    I got stuck in the first function fetchData(); with finding a proper way to pass in the link : i solved this by putting the link as  a parameter this way it can be changed on a whim and is called in the second function whereas before i tried to cal it out at the bottom

# 2: 
    i also got stuck trying to call format result at the bottom and passing in fetch data as a value forgetting it wil just retun a promise: this i solved by assinging a value in the function to call fetchdatathen use that as the value.

## i used ai to research 2 things 

1:  to find the links for the users and what would call them ex. 
    const data = await fetchData('https://jsonplaceholder.typicode.com/users/5');

2: i also used ai for the error Msg in usernames.status and if (!data) return "No data found";


#   
    Await is needed because if i go on without waiting for the data then it pauses as   if i leave fto get the data the rest of the code should go on and only the ones who need the data should wait.