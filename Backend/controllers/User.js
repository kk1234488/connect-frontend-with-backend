
let users = []

export function addUser(req,res){

    const {firstName, lastName, userName, password} = req.body

    users.push({
        firstName, lastName, userName, password
    })

    res.send(users)

    res.json({
        message: "new user added",
        userList: users
    })

}
export function getUser(req, res){

    const {userName} = req.params

    const users = users.filter((user)=>{
        return user.userName === userName
    })
    if(users){
        return res.send(users)
    }
    res.send("user not found")
    console.log(users)

    res.send()

}
export function getAll(req,res){

}
export function updateUser(req, res){

}
export function deleteUser(req,res){

}
export function deleteAll(req,res){

}