import { Link } from "react-router-dom";
import styles from "./ActionLink.module.css";

export function ActionLink({to,children,variant="primary",external=false}){
 if(external)return <a className={styles[variant]} href={to} target="_blank" rel="noopener noreferrer">{children}</a>;
 return <Link className={styles[variant]} to={to}>{children}</Link>;
}