import styled from "styled-components";

const Container = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
`;

const Input = styled.input`
  padding: 0.4rem;
  border-radius: 6px;
  border: 1px solid #ccc;
`;

const Select = styled.select`
  padding: 0.4rem;
  border-radius: 6px;
`;

export default function Filters({ filters, setFilters }) {
  return (
    <Container>
      <Select
        value={filters.location}
        onChange={(e) => setFilters({ ...filters, location: e.target.value })}
      >
        <option value="">All Locations</option>
        <option>Hyderabad</option>
        <option>Bangalore</option>
        <option>Chennai</option>
      </Select>

      <Select
        value={filters.course}
        onChange={(e) => setFilters({ ...filters, course: e.target.value })}
      >
        <option value="">All Courses</option>
        <option>CSE</option>
        <option>ECE</option>
        <option>MBA</option>
        <option>MBBS</option>
      </Select>

      <Input
        type="number"
        placeholder="Min Fee"
        value={filters.minFee}
        onChange={(e) => setFilters({ ...filters, minFee: e.target.value })}
      />
      <Input
        type="number"
        placeholder="Max Fee"
        value={filters.maxFee}
        onChange={(e) => setFilters({ ...filters, maxFee: e.target.value })}
      />

      <Input
        placeholder="Search by name"
        value={filters.search}
        onChange={(e) => setFilters({ ...filters, search: e.target.value })}
      />

      <Select
        value={filters.sort}
        onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
      >
        <option value="">Sort</option>
        <option value="low">Fee: Low → High</option>
        <option value="high">Fee: High → Low</option>
      </Select>
    </Container>
  );
}
