// 1
function getPromise (): Promise<[string, number]>  {
	 return new Promise((resolve) => {
	   resolve(['Text', 50]);
	 });
	}

	getPromise ()
	.then((data) => {
	 console.log(data);
	});

// 2
type AllType = {
	 name: string;
	 position: number;
	 color: string;
	 weight: number
}

	function compare (top: Pick<AllType, 'name' | 'color'>, bottom: Pick<AllType, 'position' | 'weight'>): AllType {
 
	 return {
	   name: top.name,
	   color: top.color,
	   position: bottom.position,
	   weight: bottom.weight,
	 }
	}

// 3
	function merge<T extends object, K extends object>(objA: T, objB: K): T & K {
  return Object.assign(objA, objB);
}
// 4
    interface componentProps {
        title:string
    }
class Component<T> {
	 constructor (public props:T) {

	 }
	}

	class Page extends Component<componentProps> {
	 pageInfo () {
	   console.log(this.props.title);
	 }
	}
