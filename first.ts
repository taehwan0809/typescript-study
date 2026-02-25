let a :string = 'kim'
// string 타입

let b:string[] = ['kim', 'park']
// string형 배열

let age :{age: number} = {age: 12};
// 값이 숫자형인 object

let c :string | number = 'kim';
//숫자 혹은 문자

type Name = string | number;
// 타입 변수에 저장하기 (대문자로 하기)
let aa :Name = 'abc'

function f(x:number) :number{
    return x*2
}
// 파라미터 타입 지정, return할 값 타입 지정

type Member = [number, boolean];
let john:Member = [123, true]
// array에 쓸 수 있는 tuple 타입임. 무조건 처음에는 number형, 다음은 boolean형이 들어와야 된다는 뜻


type Member2 = {
    [key :string] : string
    // name : string
}
let johnn : Member2 = {name: 'kim'}
// string 타입인 키에는 밸류가 스트링으로 오도록 지정



class User{
    name :string;
    constructor(name){
        this.name = name

    }
}