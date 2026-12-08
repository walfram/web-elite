import {formatAsHex} from "@/features/galaxy/model/helpers.ts";
import {ChangeEvent} from "react";
import {useAppDispatch, useAppSelector} from "@/app/store.ts";
import {changeGalaxyId, changeW0, changeW1, changeW2, switchToClassicSeed, switchToRandomSeed} from "@/features/galaxy/state/galaxySlice.ts";
import "@/features/galaxy/components/SeedForm.css";

function parseHexSeed(value: string): number | null {
  const trimmed = value.trim();
  if (!/^0x[0-9a-f]{1,4}$/i.test(trimmed)) {
    return null;
  }

  const parsed = Number.parseInt(trimmed.slice(2), 16);
  return parsed >= 0 && parsed <= 0xFFFF ? parsed : null;
}

export default function SeedForm() {
  const seed = useAppSelector(state => state.galaxy.seed);
  const galaxyId = useAppSelector(state => state.galaxy.galaxyId);
  const dispatch = useAppDispatch();

  function onClassicSeedClick() {
    dispatch(switchToClassicSeed());
  }

  function onRandomSeedClick() {
    dispatch(switchToRandomSeed());
  }

  function onW0Change(event: ChangeEvent<HTMLInputElement>) {
    const value = parseHexSeed(event.currentTarget.value);
    if (value !== null) dispatch(changeW0(value));
  }

  function onW1Change(event: ChangeEvent<HTMLInputElement>) {
    const value = parseHexSeed(event.currentTarget.value);
    if (value !== null) dispatch(changeW1(value));
  }

  function onW2Change(event: ChangeEvent<HTMLInputElement>) {
    const value = parseHexSeed(event.currentTarget.value);
    if (value !== null) dispatch(changeW2(value));
  }

  function onGalaxyIdChange(event: ChangeEvent<HTMLSelectElement>) {
    dispatch(changeGalaxyId(Number(event.currentTarget.value)));
  }

  return (
      <div>
        <button type="button" onClick={onClassicSeedClick}>Use classic seed</button>
        <button type="button" onClick={onRandomSeedClick}>Random seed</button>

        <div>
          <label>w0</label>
          <input type="text" value={formatAsHex(seed.w0)} onChange={onW0Change}/>
        </div>

        <div>
          <label>w1</label>
          <input type="text" value={formatAsHex(seed.w1)} onChange={onW1Change}/>
        </div>

        <div>
          <label>w2</label>
          <input type="text" value={formatAsHex(seed.w2)} onChange={onW2Change}/>
        </div>

        <div>
          <label>Galaxy</label>
          <select value={galaxyId} onChange={onGalaxyIdChange}>
            {
              [...Array(8)].map((_, idx) => <option key={`galaxy-id-${idx}`} value={idx}>{idx + 1}</option>)
            }
          </select>
        </div>

      </div>
  );
}
