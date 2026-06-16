import SelectBox from '../SelectBox';
import { locationOfTrainings } from '../../../utils/dropdown';

interface Props {
    value?: string | object | null,
    rest?: any,
}

const LocationOfTrainingDropdown = ({
    value = null,
    ...rest
}: Props) =>
    <SelectBox
        options={locationOfTrainings}
        value={
            typeof value === 'object'
                ? value
                : locationOfTrainings.find(obj => obj.value === value)
        }
        {...rest}
    />

export { locationOfTrainings };
export default LocationOfTrainingDropdown;
