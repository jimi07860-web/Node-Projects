import joi from "joi";

const user_vschema= joi.object({
    user_id: joi.number().integer(),
    user_name:joi.string().alphanum().min(3).max(50),
    user_email:joi.string().email({ minDomainSegments: 2, tlds: { allow: ['com', 'net'] } })
});

export {user_vschema};