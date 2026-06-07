class Api {
    constructor(endpoint = "https://dev2.vanillasoftworks.com") {
        this.endpoint = endpoint;
        this.branch = null;
    }
    setBranch(branch) {
        this.branch = branch;
    }
    async get(path) {
        let url;
        if (path.startsWith("http")) {
            url = path;
        } else {
            url = `${this.endpoint}${path}`;
        }
        if (this.branch) {
            const urlObj = new URL(url);
            urlObj.searchParams.set('idSucursal', this.branch);
            url = urlObj.toString();
        }
        try {
            const response = await fetch(url, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "auth": localStorage.getItem("token") || ""
                },
            }); 
            const raw = await response.text();

            const contentType = response.headers.get("content-type") || "";
            let data = raw;
            const looksJson =
                contentType.includes("application/json") ||
                raw.trim().startsWith("{") ||
                raw.trim().startsWith("["); 
            if (looksJson && raw.trim() !== "") {
                try {
                    data = JSON.parse(raw);
                } catch {
                    data = raw;
                }
            }

            if (!response.ok) {
                return {
                    ok: false,
                    status: response.status,
                    response,
                    data,
                };
            }
            return {
                ok: true,
                status: response.status,
                response,
                data,
            };
        } catch (error) {
            console.error(error);
            return { ok: false, error };
        }   
    }
    async post(path, body = {}) {
        let url;
        if (path.startsWith("http")) {
            url = path;
        } else {
            url = `${this.endpoint}${path}`;
        }
        if (this.branch) {
            const urlObj = new URL(url);
            urlObj.searchParams.set('idSucursal', this.branch);
            url = urlObj.toString();
        }

        try {
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",     
                    "auth": localStorage.getItem("token") || ""
                },
                body: JSON.stringify(body),
            });

            const raw = await response.text();

            const contentType = response.headers.get("content-type") || "";
            let data = raw;

            const looksJson =
                contentType.includes("application/json") ||
                raw.trim().startsWith("{") ||
                raw.trim().startsWith("[");

            if (looksJson && raw.trim() !== "") {
                try {
                    data = JSON.parse(raw);
                } catch {
                    data = raw;
                }
            }

            if (!response.ok) {
                return {
                    ok: false,
                    status: response.status,
                    response,
                    data,
                };
            }

            return {
                ok: true,
                status: response.status,
                response,
                data,
            };
        } catch (error) {
            console.error(error);
            return { ok: false, error };
        }
    }
}
export const server = "https://api-mg.mew.uy";
export default new Api(server);
//export default new Api("http://192.168.1.254:83");