import{c as i}from"./quote-DknASq4R.js";import{p as r}from"./contractPayment-C_KU6Rfj.js";import{w as u}from"./withholding-DBtrPBgT.js";const a=i([{name:"체험단 모집·운영",spec:"인스타그램 20명",qty:20,unit_price:12e4,amount:null,note:null},{name:"콘텐츠 검수·보고서",spec:"월 1회",qty:1,unit_price:6e5,amount:null,note:"결과 보고서 포함"}],"taxable"),c={title:"여름 신제품 체험단 운영",issued_on:"2026-10-20",valid_until:"발행일로부터 30일",vat_mode:"taxable",supplier:{name:null,biz_no:null,ceo:null,address:null,contact:null},recipient:{name:null,biz_no:null,ceo:null,address:null,contact:null},items:a.items,supply_total:a.supply_total,vat:a.vat,total:a.total,note:null,source:"manual",file_name:null,file_size:null,file_type:null,file_sha256:null,data_sha256:"3f6c0e1d9b2a4c5e8f7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b7c6d5e",file_url:null},d='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="none" stroke="#c8102e" stroke-width="6"/><circle cx="60" cy="60" r="43" fill="none" stroke="#c8102e" stroke-width="2"/><text x="60" y="54" font-size="20" font-weight="700" fill="#c8102e" text-anchor="middle" font-family="sans-serif">플러스</text><text x="60" y="80" font-size="20" font-weight="700" fill="#c8102e" text-anchor="middle" font-family="sans-serif">토닉인</text></svg>',m=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(d)}`,_=`# 인플루언서 용역계약서

주식회사 플러스토닉(이하 "갑"이라 한다)과 {{을_상호}}(이하 "을"이라 한다)은 아래 용역에 관하여 다음과 같이 계약을 맺는다.

## 제1조 (목적)
이 계약은 갑이 을에게 맡기는 「여름 신제품 포스팅」 용역의 내용과 대가, 그 밖에 필요한 사항을 정하는 데 목적이 있다.

## 제2조 (계약 기간)
계약 기간은 2026년 11월 1일부터 2026년 12월 31일까지로 한다.

## 제3조 (대가와 지급)
  1. 용역 대가는 금 3,000,000원(삼백만원정, 부가가치세 별도)으로 한다.
  2. 갑은 검수를 마친 뒤 을이 적은 계좌({{을 계좌번호}})로 지급한다.
  3. 을은 결과물 게시일 {{게시일}} 을 지킨다.

## 제4조 (비밀 유지)
을은 이 계약으로 알게 된 갑과 고객사의 정보를 계약이 끝난 뒤에도 남에게 알리지 않는다.

## 제5조 (그 밖의 사항)
이 계약에 정하지 않은 사항은 관계 법령과 일반 상관례에 따른다.

계약일: 2026년 10월 23일`,h={id:"sample-sign",kind:"파트너용역",title:"인플루언서 용역계약서",status:"sent",body:_,project_name:"여름 신제품 포스팅",sent_at:"2026-10-23T01:20:00Z",signed_at:null,sign_kind:null,signer_name:"김파트너",mine:!0,has_seal:!1,cancelled_at:null,cancel_reason:null,expires_at:"2026-11-06T01:20:00Z",pdf_url:null,number:"LC-20261023-5A3F",company_seal_url:m,signer_fields:[{key:"을_상호",label:"을 상호",type:"text",required:!0},{key:"을 계좌번호",label:"을 계좌번호",type:"text",required:!0},{key:"게시일",label:"게시일",type:"date",required:!0},{key:"촬영 가능일",label:"촬영 가능일",type:"date",required:!1}],attach_requests:[{key:"biz",label:"사업자등록증",required:!0}],attachments:[],our_role:"갑",issuer:{name:"주식회사 플러스토닉",ceo:"한소영",biz_no:"123-45-67890",address:"서울특별시 성동구 성수이로 113"},party:{name:"김파트너 스튜디오",ceo:"김파트너",biz_no:null,address:null},quote:c};function f(t,l){if(t.vat_mode!=="withholding")return null;const e=Math.max(0,Math.floor(Number(t.supply_total)||0));if(!e)return null;if(l&&Number(l.total)===e){const o=r(l);if(o.length)return o.reduce((n,s)=>n+Number(s.amount)-u(Number(s.amount),"개인"),0)}return e-u(e,"개인")}function x(t,l){const e=f(t,l),{net_total:o,...n}=t;return e===null?n:{...n,net_total:e}}export{m as S,h as a,x as w};
