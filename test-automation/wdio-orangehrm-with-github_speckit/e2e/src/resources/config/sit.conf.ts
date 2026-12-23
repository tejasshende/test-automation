import { config as baseConfig } from "../../../../wdio.conf";

//exporting the config for SIT env
export const config = Object.assign(baseConfig, {

    //setting all the config related to SIT environemnt

    environment: "SIT",
    baseUrl: "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",

    // API Config
    apiBaseURL: "XXXXXXX",

    //Database Config
    sqlConfig: {
        user: 'XXXXXXX',
        password: 'XXXXXXX',
        connectionString: "server:port/PID"
    }
});