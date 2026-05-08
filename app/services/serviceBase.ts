export const get = async <T> (url:string) => {
    const response = await fetch(url);

    if (response.ok) {
       return (await response.json()) as T;
    }
    else {
        console.log("kunde ej hämta datan från APIt")
    }
}