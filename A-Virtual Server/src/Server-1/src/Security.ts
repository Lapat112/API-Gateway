
import { dataStore } from "../../DataStore";

export function Validation_Upload() {

    const data = dataStore.CreerhubUpload;
    const ALLOWED_REGEX = /^[\p{L}\p{M}0-9 @.]*$/u;

    // กัน crash ถ้ายังไม่มีข้อมูล
    if (!data || typeof data !== "object") {
        return {
            XSS: "fail",
            FullName: "0", Profes: "0", Email: "0", Phon: "0", Bio: "0",
            jobName: "0", jobLocation: "0", jobType: "0",
            salary: "0", jobSkill: "0", userId: "0"
        };
    }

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
    if (!checkData(data)) {
        return {
            XSS: "fail",
            FullName: "0", Profes: "0", Email: "0", Phon: "0", Bio: "0",
            jobName: "0", jobLocation: "0", jobType: "0",
            salary: "0", jobSkill: "0", userId: "0"
        };
    }

    const XSS = "pass";

    let FullName: string;
    let Profes: string;
    let Email: string;
    let Phon: string;
    let Bio: string;
    let jobName: string;
    let jobLocation: string;
    let jobType: string;
    let salary: string;
    let jobSkill: string;
    let userId: string;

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

    if (Number.isFinite(data.Phon)) {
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

    if (typeof data.jobLocation === "string") {
        jobLocation = "1";
    } else {
        jobLocation = "0";
    }

    if (typeof data.jobType === "string") {
        jobType = "1";
    } else {
        jobType = "0";
    }

    if (Number.isFinite(data.salary)) {
        salary = "1";
    } else {
        salary = "0";
    }

    if (typeof data.jobSkill === "string") {
        jobSkill = "1";
    } else {
        jobSkill = "0";
    }

    if (Number.isInteger(data.userId)) {
        userId = "1";
    } else {
        userId = "0";
    }

    return {
        XSS,
        FullName,
        Profes,
        Email,
        Phon,
        Bio,
        jobName,
        jobLocation,
        jobType,
        salary,
        jobSkill,
        userId
    };
}

export function Validation_Register() {

}
