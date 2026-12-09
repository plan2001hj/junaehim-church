"use client";

import { useCallback, useState, type CSSProperties } from "react";
import { staff, staffGroups, type Staff } from "@/data/church";
import { SectionHead } from "@/components/common/Heading";
import { NameTile, Portrait } from "@/components/common/Photo";
import Modal from "@/components/common/Modal";

const StaffPhoto = ({ person }: { person: Staff }) =>
  person.photo ? <Portrait name={person.photo} alt={person.name} /> : <NameTile name={person.name} />;

/* 교회 소개 · 교역자 (사진을 누르면 약력 팝업) — 스타일: src/styles/pages/about.css */
export default function StaffSection() {
  const [selected, setSelected] = useState<Staff | null>(null);
  const close = useCallback(() => setSelected(null), []);

  return (
    <section className="sec soft" id="staff">
      <div className="wrap">
        <SectionHead eyebrow="Staff" title="교역자" desc="사진을 누르면 약력이 보입니다." />

        {staffGroups.map((group) => (
          <div className="staffgrp" key={group.id}>
            <h3>{group.label}</h3>
            <div className="staff">
              {staff
                .filter((s) => s.group === group.id)
                .map((s, i) => (
                  <button className={s.check ? "person rv tbd" : "person rv"} style={{ "--d": `${(i % 5) * 0.06}s` } as CSSProperties} onClick={() => setSelected(s)} key={s.name}>
                    <div className="zoom">
                      <StaffPhoto person={s} />
                    </div>
                    <b>
                      {s.name}
                      <em>{s.role}</em>
                    </b>
                    <small>{s.duty}</small>
                  </button>
                ))}
            </div>
          </div>
        ))}
      </div>

      {/* 약력 팝업 */}
      {selected && (
        <Modal onClose={close}>
          {/* 약력 팝업 — 왼쪽 큰 사진 + 오른쪽 이름·약력 (핸드폰은 위 사진, 아래 글) · 스타일: about.css 의 .spop */}
          <div className="spop">
            <div className="spop-ph">
              <StaffPhoto person={selected} />
            </div>
            <div className="spop-body">
              <span className="spop-role">주내힘교회 {selected.role}</span>
              <h3>
                {selected.name}
                <em>{selected.role}</em>
              </h3>
              {selected.duty && <p className="spop-duty">{selected.duty}</p>}
              {selected.edu.length > 0 && (
                <div className="spop-sec">
                  <h4>학력 · 안수</h4>
                  <ul>
                    {selected.edu.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              )}
              {selected.career.length > 0 && (
                <div className="spop-sec">
                  <h4>주요 약력</h4>
                  <ul>
                    {selected.career.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}
