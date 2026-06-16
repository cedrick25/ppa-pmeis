import SelectBox from '../SelectBox';
import { trainings } from '../../../utils/dropdown';

interface Props {
    value?: string | object | null,
    type?: string | null,
    rest?: any,
}

const TrainingDropdown = ({
    value = null,
    type = 'Personnel',
    ...rest
}: Props) =>
    <SelectBox
        options={trainings.filter(obj => obj.type == null || obj.type == type)}
        value={
            typeof value === 'object'
                ? value
                : trainings.find(obj => obj.value === value)
        }
        {...rest}
    />

export { trainings };
export default TrainingDropdown;
