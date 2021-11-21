interface ValidationItem {
    key: string, 
    value: any, 
    rules: string,
    name?: string,
}

interface ValidationItems extends Array<ValidationItem>{}

const parseConfig = (config: Array<Array<any>>) => config.map(x => ({
    key: x[0],
    value: x[1],
    rules: x[2],
    name: x[3],
}))

export const validate = (params: ValidationItems | Array<Array<any>>) => {
    const config = typeof params[0]['key'] !== 'undefined' ? params : parseConfig(params);
    const result = {};
    
    config.forEach((item: ValidationItem) => {
        const { key, value, rules, name } = item;
        
        if (rules) {
            const validationRules = rules.split('|'); 
            const fieldName = name || 'This field';

            validationRules.forEach(rule => {
                const ruleFragments = rule.split('[');
                const ruleName = ruleFragments[0];

                switch (ruleName) {
                    case 'required':
                        if (
                            value === null 
                            || value === undefined 
                            || value === ''
                        ) {
                            result[key] = `${fieldName} is required`;
                        }

                        break;
                    case 'matches':
                        const against = config.find(c => c.key === ruleFragments[1].slice(0, -1));

                        if (against && against.value !== value) {
                            result[key] = `${fieldName} must match the value of ${against.name || against.key}`;
                        }

                        break;
                }
            });
        }
    });

    return result;
}