
import { dataStore, ProductStore , SellProduct } from "../../../DataStore";

export function Validation_Upload() {
    const data = dataStore.CreerhubUpload;

    const ALLOWED_REGEX = /^[\p{L}\p{M}0-9 @.-]*$/u;

    // กัน crash ถ้ายังไม่มีข้อมูล
    if (!data || typeof data !== "object") {
        return {
            XSS: "fail",
            FullName: "0",
            Profes: "0",
            Email: "0",
            Phon: "0",
            Bio: "0",
            jobName: "0",
            jobType: "0",
            salary: "0",
            jobSkill: "0",
            address: "0",
        };
    }

    // แยก userId ออกจากข้อมูลที่ต้องตรวจสอบ
    const { userId, ...validationData } = data;

    // ข้อมูลที่ต้องส่งกลับ
    const RawData = {
        ...validationData,
        userId
    };

    // XSS Validation
    function checkData(value: any): boolean {
        if (typeof value === "string") {
            return ALLOWED_REGEX.test(value);
        }

        if (typeof value === "object" && value !== null) {
            return Object.values(value).every(item => checkData(item));
        }

        if (
            typeof value === "number" ||
            typeof value === "boolean" ||
            value === null
        ) {
            return true;
        }

        return false;
    }

    // ถ้า XSS ไม่ผ่าน ให้หยุด ไม่ตรวจ Datatype
    if (!checkData(validationData)) {
        return {
            XSS: "fail",
            RawData,
            FullName: "0",
            Profes: "0",
            Email: "0",
            Phon: "0",
            Bio: "0",
            jobName: "0",
            jobType: "0",
            salary: "0",
            jobSkill: "0",
            address: "0",
        };
    }

    const XSS = "pass";

    let FullName: string;
    let Profes: string;
    let Email: string;
    let Phon: string;
    let Bio: string;
    let jobName: string;
    let jobType: string;
    let salary: string;
    let jobSkill: string;
    let address: string;

    if (typeof data.FullName === "string") {
        FullName = "1";
    } else {
        FullName = "0";
    }

    if (typeof data.Profes === "string") {
        Profes = "1";
    } else {
        Profes = "0";
    }

    if (typeof data.Email === "string") {
        Email = "1";
    } else {
        Email = "0";
    }

    if (typeof data.Phon === "string" && /^[0-9]+$/.test(data.Phon)) {
        Phon = "1";
    } else {
        Phon = "0";
    }

    if (typeof data.Bio === "string") {
        Bio = "1";
    } else {
        Bio = "0";
    }

    if (typeof data.jobName === "string") {
        jobName = "1";
    } else {
        jobName = "0";
    }

    if (typeof data.jobType === "string") {
        jobType = "1";
    } else {
        jobType = "0";
    }

    if (typeof data.salary === "string" && /^[0-9]+$/.test(data.salary)) {
        salary = "1";
    } else {
        salary = "0";
    }

    if (typeof data.jobSkill === "string") {
        jobSkill = "1";
    } else {
        jobSkill = "0";
    }

    if (typeof data.address === "string") {
        address = "1";
    } else {
        address = "0";
    }

    // ตรวจสอบว่าทุก Field ผ่านหรือไม่
    const isValid =
        XSS === "pass" &&
        FullName === "1" &&
        Profes === "1" &&
        Email === "1" &&
        Phon === "1" &&
        Bio === "1" &&
        jobName === "1" &&
        jobType === "1" &&
        salary === "1" &&
        jobSkill === "1" &&
        address === "1";

    if (isValid) {
        return {
            XSS,
            Status: "success",
            RawData,
            FullName,
            Profes,
            Email,
            Phon,
            Bio,
            jobName,
            jobType,
            salary,
            jobSkill,
            address
        };
    } else {
        return {
            XSS,
            Status: "fail",
            RawData,
            FullName,
            Profes,
            Email,
            Phon,
            Bio,
            jobName,
            jobType,
            salary,
            jobSkill,
            address
        };
    }
}

export function Validation_Register() {

}














/* WarehouseManager */

export function Validation_ProductStore() {

const dataWhere = ProductStore.ProductUpload;

const ALLOWED_REGEX = /^[\p{L}\p{M}0-9 @.-]*$/u;

console.log("========== XSS CHECK START ==========");
console.log("ProductUpload:", dataWhere);

// กัน crash ถ้ายังไม่มีข้อมูล
if (!dataWhere || typeof dataWhere !== "object") {
    console.log("ERROR: dataWhere is invalid");
    console.log("Type:", typeof dataWhere);

    return {
        XSS: "fail",
        Name: "0",
        Remaining: "0",
        Price: "0",
    };
}

// XSS Validation
function checkData(value: any, key = "root"): boolean {

    console.log("Checking:", key);
    console.log("Value:", value);
    console.log("Type:", typeof value);

    if (typeof value === "string") {
        const result = ALLOWED_REGEX.test(value);

        console.log("Regex Result:", result);

        if (!result) {
            console.log("XSS FAILED AT:", key);
        }

        return result;
    }

    if (typeof value === "object" && value !== null) {
        return Object.entries(value).every(([itemKey, itemValue]) =>
            checkData(itemValue, itemKey)
        );
    }

    if (
        typeof value === "number" ||
        typeof value === "boolean" ||
        value === null
    ) {
        console.log("Allowed Type:", key);
        return true;
    }

    console.log("INVALID TYPE:", key);
    return false;
}

// ตรวจสอบ XSS
const xssResult = checkData(dataWhere);

console.log("========== XSS RESULT ==========");
console.log("XSS:", xssResult);

// ถ้า XSS ไม่ผ่าน ให้หยุด ไม่ตรวจ Datatype
if (!xssResult) {
    console.log("STOP: XSS Validation Failed");

    return {
        XSS: "fail",
        Name: "0",
        Remaining: "0",
        Price: "0",
    };
}

console.log("XSS Validation Passed");


const XSS = "pass";

let Name: string;
let Remaining: string;
let Price: string;

if (typeof dataWhere.Name === "string") {
    Name = "1";
} else {
    Name = "0";
}

if (typeof dataWhere.Remaining === "string") {
    Remaining = "1";
} else {
    Remaining = "0";
}

if (typeof dataWhere.Price === "string") {
    Price = "1";
} else {
    Price = "0";
}

// ตรวจสอบว่าทุก Field ผ่านหรือไม่
const isValid =
    XSS === "pass" &&
    Name === "1" &&
    Remaining === "1" &&
    Price === "1";

if (isValid) {
    return {
        XSS,
        Status: "success",
        RawData: dataWhere,
        Name,
        Remaining,
        Price
    };
} else {
    return {
        XSS,
        Status: "fail",
        RawData: dataWhere,
        Name,
        Remaining,
        Price
    };
 }
}














/********* SellProduct *********/
export function Validation_SellProduct() {
    const dataWhere = SellProduct.SellProductUpload;
    const ALLOWED_REGEX = /^[\p{L}\p{M}0-9 @.-]*$/u;

    console.log("========== XSS CHECK START ==========");
    console.log("SellProduct:", dataWhere);

    // กัน crash ถ้ายังไม่มีข้อมูล
    if (!dataWhere || typeof dataWhere !== "object") {
        console.log("ERROR: dataWhere is invalid");
        console.log("Type:", typeof dataWhere);

        return {
            XSS: "fail",
            Name: "0",
            QuantitySold: "0",
            Profit: "0",
            Day: "0"
        };
    }

    // XSS Validation
    function checkData(value: any, key = "root"): boolean {
        console.log("Checking:", key);
        console.log("Value:", value);
        console.log("Type:", typeof value);

        if (typeof value === "string") {
            // อนุญาต / เฉพาะ Field day
            const result = key === "day"
                ? /^\d{1,2}\/\d{1,2}\/\d{1,4}$/.test(value)
                : ALLOWED_REGEX.test(value);

            console.log("Regex Result:", result);

            if (!result) {
                console.log("XSS FAILED AT:", key);
            }

            return result;
        }

        if (typeof value === "object" && value !== null) {
            return Object.entries(value).every(([itemKey, itemValue]) =>
                checkData(itemValue, itemKey)
            );
        }

        if (
            typeof value === "number" ||
            typeof value === "boolean" ||
            value === null
        ) {
            console.log("Allowed Type:", key);
            return true;
        }

        console.log("INVALID TYPE:", key);
        return false;
    }

    // ตรวจสอบ XSS
    const xssResult = checkData(dataWhere);

    console.log("========== XSS RESULT ==========");
    console.log("XSS:", xssResult);

    // ถ้า XSS ไม่ผ่าน ให้หยุด ไม่ตรวจ Datatype
    if (!xssResult) {
        console.log("STOP: XSS Validation Failed");

        return {
            XSS: "fail",
            Name: "0",
            QuantitySold: "0",
            Profit: "0",
            Day: "0"
        };
    }

    console.log("XSS Validation Passed");

    const XSS = "pass";

    // ตรวจ Datatype ของแต่ละ Field
    const Name = typeof dataWhere.Name === "string" ? "1" : "0";
    const QuantitySold = typeof dataWhere.quantitysold === "number" ? "1" : "0";
    const Profit = typeof dataWhere.calculatedProfit === "number" ? "1" : "0";
    const Day = typeof dataWhere.day === "string" ? "1" : "0";

    // ตรวจสอบว่าทุก Field ผ่านหรือไม่
    const isValid =
        XSS === "pass" &&
        Name === "1" &&
        QuantitySold === "1" &&
        Profit === "1" &&
        Day === "1";

    return {
        XSS,
        Status: isValid ? "success" : "fail",
        RawData: dataWhere,
        Name,
        QuantitySold,
        Profit,
        Day
    };
}