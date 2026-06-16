import SelectBox from '../SelectBox';
import { natureOfTrainings } from '../../../utils/dropdown';

interface Props {
    value?: string | object | null,
    rest?: any,
}

const NatureOfTrainingDropdown = ({
    value = null,
    ...rest
}: Props) =>
    <SelectBox
        options={natureOfTrainings}
        value={
            typeof value === 'object'
                ? value
                : natureOfTrainings.find(obj => obj.value === value)
        }
        {...rest}
    />

export { natureOfTrainings };
export default NatureOfTrainingDropdown;
