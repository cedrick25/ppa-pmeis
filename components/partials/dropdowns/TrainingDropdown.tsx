import SelectBox from '../SelectBox';
import { trainings } from '../../../utils/dropdown';

interface Props {
    value?: string | object | null,
    rest?: any,
}

const TrainingDropdown = ({
    value = null,
    ...rest
}: Props) =>
    <SelectBox
        options={trainings}
        value={
            typeof value === 'object'
                ? value
                : trainings.find(obj => obj.value === value)
        }
        {...rest}
    />

export { trainings };
export default TrainingDropdown;
