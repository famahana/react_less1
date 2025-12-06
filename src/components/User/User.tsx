import type {UserType} from "./types/UserType";
const User = (obj:{name:string;age: number})=>{
    return <>I am user{obj.name}{+obj.age}</>

}
export default User