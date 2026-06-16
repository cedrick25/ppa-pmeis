import SelectBox from '../SelectBox';
import { technicalAssistanceRoles } from '../../../utils/dropdown';

interface Props {
    value?: string | object | null,
    rest?: any,
}

const TechnicalAssistanceRoleDropdown = ({
    value = null,
    ...rest
}: Props) =>
    <SelectBox
        options={technicalAssistanceRoles}
        value={
            typeof value === 'object'
                ? value
                : technicalAssistanceRoles.find(obj => obj.value === value)
        }
        {...rest}
    />

export { technicalAssistanceRoles };
export default TechnicalAssistanceRoleDropdown;
